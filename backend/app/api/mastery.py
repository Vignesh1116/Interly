from datetime import datetime, timezone
from typing import Any, Dict, List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from app.api.deps import get_active_profile, touch_profile_activity
from app.core.database import get_db
from app.models.models import (
    GrammarMistakeRecord,
    InterviewAnswer,
    InterviewSession,
    LearnerProfile,
    Question,
    SpeakingAttempt,
)
from app.seed.communication_data import UNEXPECTED_QUESTION_POOL
from app.services.adaptive_engine import compute_adaptive_profile
from app.services.ai_provider import get_ai_provider
from app.services.conversation_engine import (
    CONVERSATION_PERSONAS,
    generate_natural_partner_reply,
)
from app.services.evaluator import analyze_framework_coverage
from app.services.mistake_analyzer import log_mistakes_for_profile

router = APIRouter(prefix="/api", tags=["Mistake Analyzer, Adaptive Engine & Conversations"])


class MistakeAnalyzeRequest(BaseModel):
    text: str = Field(min_length=2)
    source_mode: str = "analyzer"


class UnexpectedStartRequest(BaseModel):
    difficulty: Optional[int] = Field(default=None, ge=1, le=3)


class UnexpectedRespondRequest(BaseModel):
    answer: str = Field(min_length=2)
    duration_sec: int = Field(default=0, ge=0)
    is_followup: bool = False


class ConversationStartRequest(BaseModel):
    persona: str = Field(min_length=1, max_length=60)


class ConversationTurnRequest(BaseModel):
    message: str = Field(min_length=1)
    duration_sec: int = Field(default=0, ge=0)


# --- MODULE 2: PERSONAL GRAMMAR MISTAKE ANALYZER ---

@router.post("/mistakes/analyze")
def analyze_and_record_mistakes(
    payload: MistakeAnalyzeRequest,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    analysis = log_mistakes_for_profile(
        db=db,
        profile_id=profile.id,
        text=payload.text,
        source_mode=payload.source_mode,
    )
    touch_profile_activity(db, profile)
    db.commit()
    return analysis


@router.get("/mistakes/history")
def list_mistake_history(
    include_mastered: bool = Query(default=False),
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    query = db.query(GrammarMistakeRecord).filter(
        GrammarMistakeRecord.profile_id == profile.id
    )
    if not include_mastered:
        query = query.filter(GrammarMistakeRecord.mastered == False)
    rows = query.order_by(
        GrammarMistakeRecord.occurrence_count.desc(),
        GrammarMistakeRecord.last_seen_at.desc(),
    ).all()
    return [
        {
            "id": r.id,
            "source_mode": r.source_mode,
            "category": r.mistake_category,
            "rule_key": r.rule_key,
            "original_sentence": r.original_sentence,
            "corrected_sentence": r.corrected_sentence,
            "exact_mistake": r.exact_mistake,
            "why_wrong": r.why_wrong,
            "grammar_rule": r.grammar_rule,
            "tanglish_explanation": r.tanglish_explanation,
            "examples": r.examples_json,
            "similar_exercise": r.similar_exercise_json,
            "occurrence_count": r.occurrence_count,
            "mastered": r.mastered,
            "last_seen_at": r.last_seen_at.isoformat() if r.last_seen_at else None,
        }
        for r in rows
    ]


@router.post("/mistakes/{mistake_id}/master")
def mark_mistake_mastered(
    mistake_id: int,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    rec = (
        db.query(GrammarMistakeRecord)
        .filter(
            GrammarMistakeRecord.id == mistake_id,
            GrammarMistakeRecord.profile_id == profile.id,
        )
        .first()
    )
    if not rec:
        raise HTTPException(status_code=404, detail="Mistake record not found")
    rec.mastered = True
    db.add(rec)
    db.commit()
    return {"id": rec.id, "mastered": True}


@router.get("/mistakes/revision-quiz")
def generate_targeted_revision(
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    """Generate targeted revision drills from the learner's repeated mistakes and weakest grammar topics."""
    mistakes = (
        db.query(GrammarMistakeRecord)
        .filter(
            GrammarMistakeRecord.profile_id == profile.id,
            GrammarMistakeRecord.mastered == False,
        )
        .order_by(GrammarMistakeRecord.occurrence_count.desc())
        .limit(8)
        .all()
    )
    mistake_drills = [
        {
            "mistake_id": m.id,
            "category": m.mistake_category,
            "occurrence_count": m.occurrence_count,
            "rule": m.grammar_rule,
            "tanglish": m.tanglish_explanation,
            **(m.similar_exercise_json or {}),
        }
        for m in mistakes
        if m.similar_exercise_json
    ]

    adaptive = compute_adaptive_profile(db, profile)
    weak_slugs = adaptive.get("foundation_pending", [])[:2]
    grammar_qs = []
    if weak_slugs:
        rows = (
            db.query(Question)
            .filter(Question.category == "grammar", Question.topic.in_(weak_slugs))
            .limit(6)
            .all()
        )
        grammar_qs = [
            {
                "id": q.id,
                "topic": q.topic,
                "prompt": q.prompt,
                "options": q.options_json,
                "correct_answer": q.correct_answer,
                "explanation": q.explanation,
                "tanglish_note": q.tanglish_note,
            }
            for q in rows
        ]

    return {
        "mistake_drills": mistake_drills,
        "recommended_grammar_questions": grammar_qs,
    }


# --- MODULE 10 & 11: ADAPTIVE LEARNING ENGINE ---

@router.get("/adaptive/summary")
def get_adaptive_summary(
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    return compute_adaptive_profile(db, profile)


# --- MODULE 6: SPEAK WITHOUT FEAR (UNEXPECTED QUESTION TRAINER) ---

@router.post("/unexpected/start")
def start_unexpected_question(
    payload: UnexpectedStartRequest,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    adaptive = compute_adaptive_profile(db, profile)
    diff = payload.difficulty
    if diff is None:
        tier = adaptive["difficulty_tier"]
        diff = 3 if tier == "advanced" else (2 if tier == "intermediate" else 1)

    candidates = [q for q in UNEXPECTED_QUESTION_POOL if q["difficulty"] == diff] or UNEXPECTED_QUESTION_POOL
    # Rotate based on existing sessions so learner gets fresh questions
    prior_count = (
        db.query(InterviewSession)
        .filter(InterviewSession.profile_id == profile.id, InterviewSession.mode == "unexpected_trainer")
        .count()
    )
    chosen = candidates[prior_count % len(candidates)]

    session = InterviewSession(
        profile_id=profile.id,
        track="unexpected_trainer",
        role=f"Speak Without Fear (Level {diff})",
        mode="unexpected_trainer",
        status="in_progress",
        current_step=0,
        question_queue_json=[chosen],
        evaluation_source="rule_based",
    )
    db.add(session)
    touch_profile_activity(db, profile)
    db.commit()
    db.refresh(session)

    return {
        "session_id": session.id,
        "difficulty": diff,
        "question": {
            "id": chosen["id"],
            "text": chosen["question"],
            "thinking_seconds": 10,
            "is_followup": False,
        },
        "structure_guide": [
            "1. Direct Answer — State your clear view in sentence 1.",
            "2. Reason — Explain why ('because...').",
            "3. Explanation — Add 1–2 clarifying details.",
            "4. Example — Share a real or practical example.",
            "5. Conclusion — Close naturally in 1 crisp line.",
        ],
    }


@router.post("/unexpected/{session_id}/respond")
def respond_unexpected_question(
    session_id: int,
    payload: UnexpectedRespondRequest,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    session = (
        db.query(InterviewSession)
        .filter(
            InterviewSession.id == session_id,
            InterviewSession.profile_id == profile.id,
            InterviewSession.mode == "unexpected_trainer",
        )
        .first()
    )
    if not session:
        raise HTTPException(status_code=404, detail="Unexpected question session not found")

    q_obj = (session.question_queue_json or [UNEXPECTED_QUESTION_POOL[0]])[0]
    provider = get_ai_provider()
    eval_res = provider.evaluate_response(
        text=payload.answer,
        context_prompt=q_obj["question"],
        duration_sec=payload.duration_sec,
        target_duration_sec=60,
        framework_mode=True,
    )
    log_mistakes_for_profile(db, profile.id, payload.answer, source_mode="unexpected_trainer")

    fw = analyze_framework_coverage(payload.answer)
    dreec = {
        "direct_answer": fw["parts"]["introduction"],
        "reason": fw["parts"]["reason"],
        "explanation": fw["parts"]["main_point"],
        "example": fw["parts"]["example"],
        "conclusion": fw["parts"]["conclusion"],
    }

    # Save as SpeakingAttempt so it updates independent_response_ability metric cleanly
    db.add(
        SpeakingAttempt(
            profile_id=profile.id,
            mode="unexpected_trainer",
            topic_id=q_obj["id"],
            topic_title=q_obj["question"],
            prompt=q_obj["question"],
            framework_used="DREEC",
            duration_sec=payload.duration_sec,
            target_duration_sec=60,
            transcript=payload.answer,
            written_response=payload.answer,
            wpm=eval_res["measured_metrics"].get("wpm") or 0.0,
            filler_words_count=eval_res["measured_metrics"].get("filler_words_count", 0),
            filler_words_json=eval_res["measured_metrics"].get("filler_words_breakdown", {}),
            vocabulary_variety_score=eval_res.get("vocabulary_variety_pct", 0.0),
            grammar_issues_json=eval_res.get("grammar_issues", []),
            feedback_json=eval_res,
            overall_score=eval_res["scores"]["overall"],
            evaluation_source=eval_res["evaluation_source"],
        )
    )

    next_followup = None if payload.is_followup else q_obj.get("followup")
    if payload.is_followup:
        session.status = "completed"
        session.score = eval_res["scores"]["overall"]
        session.completed_at = datetime.now(timezone.utc)
        db.add(session)

    touch_profile_activity(db, profile)
    db.commit()

    return {
        "evaluation": eval_res,
        "dreec_coverage": dreec,
        "tanglish_hint": q_obj.get("tanglish_hint", ""),
        "followup_question": next_followup,
        "suggested_next_difficulty": min(3, q_obj["difficulty"] + 1) if eval_res["scores"]["overall"] >= 75 else q_obj["difficulty"],
    }


# --- MODULE 8: REAL CONVERSATION SIMULATOR ---

@router.get("/conversations/personas")
def list_conversation_personas():
    return [
        {
            "key": k,
            "title": v["title"],
            "partner_name": v["partner_name"],
            "tanglish_context": v["tanglish_context"],
        }
        for k, v in CONVERSATION_PERSONAS.items()
    ]


@router.post("/conversations/start")
def start_conversation(
    payload: ConversationStartRequest,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    persona = CONVERSATION_PERSONAS.get(payload.persona)
    if not persona:
        raise HTTPException(status_code=404, detail="Unknown conversation persona")

    session = InterviewSession(
        profile_id=profile.id,
        track=f"conv_{payload.persona}",
        role=persona["partner_name"],
        mode="conversation",
        status="in_progress",
        current_step=0,
        question_queue_json=[{"speaker": "partner", "text": persona["opening"]}],
        evaluation_source="rule_based",
    )
    db.add(session)
    touch_profile_activity(db, profile)
    db.commit()
    db.refresh(session)

    return {
        "session_id": session.id,
        "persona": payload.persona,
        "partner_name": persona["partner_name"],
        "title": persona["title"],
        "tanglish_context": persona["tanglish_context"],
        "opening_message": persona["opening"],
    }


@router.post("/conversations/{session_id}/turn")
def send_conversation_turn(
    session_id: int,
    payload: ConversationTurnRequest,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    session = (
        db.query(InterviewSession)
        .filter(
            InterviewSession.id == session_id,
            InterviewSession.profile_id == profile.id,
            InterviewSession.mode == "conversation",
        )
        .first()
    )
    if not session:
        raise HTTPException(status_code=404, detail="Conversation session not found")

    persona_key = session.track.replace("conv_", "", 1)
    history = list(session.question_queue_json or [])
    last_partner_msg = next((m["text"] for m in reversed(history) if m["speaker"] == "partner"), "")

    provider = get_ai_provider()
    eval_res = provider.evaluate_response(
        text=payload.message,
        context_prompt=last_partner_msg,
        duration_sec=payload.duration_sec,
        target_duration_sec=45,
        framework_mode=False,
    )
    log_mistakes_for_profile(db, profile.id, payload.message, source_mode=f"conversation_{persona_key}")

    turn_idx = session.current_step
    partner_out = generate_natural_partner_reply(persona_key, payload.message, turn_idx)

    scores = eval_res["scores"]
    db.add(
        InterviewAnswer(
            session_id=session.id,
            profile_id=profile.id,
            question_id=f"turn-{turn_idx}",
            question_text=last_partner_msg,
            user_answer=payload.message,
            is_followup=turn_idx > 0,
            relevance_score=scores["relevance"],
            grammar_score=scores["grammar"],
            clarity_score=scores["clarity"],
            structure_score=scores["structure"],
            vocabulary_score=scores["vocabulary"],
            feedback_json=eval_res,
            improved_version=eval_res.get("improved_version", ""),
        )
    )

    history.append({"speaker": "learner", "text": payload.message})
    history.append({"speaker": "partner", "text": partner_out["reply"]})
    session.question_queue_json = history
    session.current_step = turn_idx + 1

    if partner_out["is_complete"]:
        session.status = "completed"
        all_turns = db.query(InterviewAnswer).filter(InterviewAnswer.session_id == session.id).all()
        session.score = round(
            sum((a.grammar_score + a.clarity_score + a.relevance_score) / 3.0 for a in all_turns)
            / max(1, len(all_turns)),
            1,
        )
        session.completed_at = datetime.now(timezone.utc)

    db.add(session)
    touch_profile_activity(db, profile)
    db.commit()

    return {
        "partner_reply": partner_out["reply"],
        "is_complete": partner_out["is_complete"],
        "turn_feedback": {
            "scores": scores,
            "grammar_issues": eval_res.get("grammar_issues", []),
            "improved_version": eval_res.get("improved_version", ""),
            "tanglish_tips": eval_res.get("tanglish_tips", []),
        },
        "session_score": session.score if partner_out["is_complete"] else None,
    }
