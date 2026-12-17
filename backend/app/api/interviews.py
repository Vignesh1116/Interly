from datetime import datetime, timezone
from typing import Any, Dict, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_active_profile, touch_profile_activity
from app.core.database import get_db
from app.models.models import InterviewAnswer, InterviewSession, LearnerProfile
from app.schemas.schemas import MockInterviewAnswerRequest, MockInterviewStartRequest
from app.seed.interviews_data import MOCK_INTERVIEW_TRACKS
from app.services.ai_provider import get_ai_provider
from app.services.mistake_analyzer import log_mistakes_for_profile

router = APIRouter(prefix="/api", tags=["Mock Interview Simulator"])


def _pick_dynamic_followup(question_obj: Dict[str, Any], user_answer: str) -> str | None:
    """Choose a contextual follow-up without fabricating AI."""
    followups = question_obj.get("followups") or []
    if not followups:
        return None
    lower = user_answer.lower()
    word_count = len(user_answer.split())
    if word_count < 16:
        return f"Your answer was quite brief. Could you expand with a concrete example? ({followups[0]})"
    if "coding" in lower or "software" in lower or "it" in lower:
        return followups[0]
    return followups[0]


@router.get("/mock-interviews/tracks")
def list_mock_tracks():
    return [
        {
            "track": key,
            "title": val["title"],
            "role": val["role"],
            "tanglish_note": val["tanglish_note"],
            "question_count": len(val["questions"]),
        }
        for key, val in MOCK_INTERVIEW_TRACKS.items()
    ]


@router.post("/mock-interviews/start")
def start_mock_interview(
    payload: MockInterviewStartRequest,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    track_data = MOCK_INTERVIEW_TRACKS.get(payload.track)
    if not track_data:
        raise HTTPException(status_code=404, detail="Unknown mock interview track")

    queue = [
        {
            "id": q["id"],
            "text": q["text"],
            "followups": q.get("followups", []),
            "sample": q.get("sample", ""),
            "is_followup": False,
        }
        for q in track_data["questions"]
    ]

    session = InterviewSession(
        profile_id=profile.id,
        track=payload.track,
        role=track_data["role"],
        mode=payload.mode,
        status="in_progress",
        current_step=0,
        question_queue_json=queue,
        evaluation_source="rule_based",
    )
    db.add(session)
    touch_profile_activity(db, profile)
    db.commit()
    db.refresh(session)

    first_q = queue[0]
    return {
        "session_id": session.id,
        "track": session.track,
        "role": session.role,
        "status": session.status,
        "current_step": 0,
        "total_planned": len(queue),
        "current_question": {
            "id": first_q["id"],
            "text": first_q["text"],
            "is_followup": False,
        },
    }


@router.post("/mock-interviews/{session_id}/answer")
def submit_mock_interview_answer(
    session_id: int,
    payload: MockInterviewAnswerRequest,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    session = (
        db.query(InterviewSession)
        .filter(InterviewSession.id == session_id, InterviewSession.profile_id == profile.id)
        .first()
    )
    if not session:
        raise HTTPException(status_code=404, detail="Interview session not found")
    if session.status == "completed":
        raise HTTPException(status_code=400, detail="This interview session is already completed")

    queue = list(session.question_queue_json or [])
    idx = session.current_step
    if idx >= len(queue):
        raise HTTPException(status_code=400, detail="No active question remaining")

    current_q = queue[idx]
    provider = get_ai_provider()
    eval_res = provider.evaluate_response(
        text=payload.user_answer,
        context_prompt=current_q["text"],
        duration_sec=payload.duration_sec,
        target_duration_sec=60,
        framework_mode=False,
    )
    scores = eval_res["scores"]

    ans = InterviewAnswer(
        session_id=session.id,
        profile_id=profile.id,
        question_id=current_q["id"],
        question_text=current_q["text"],
        user_answer=payload.user_answer,
        is_followup=bool(current_q.get("is_followup", False)),
        relevance_score=scores["relevance"],
        grammar_score=scores["grammar"],
        clarity_score=scores["clarity"],
        structure_score=scores["structure"],
        vocabulary_score=scores["vocabulary"],
        feedback_json=eval_res,
        improved_version=eval_res.get("improved_version", ""),
        retry_count=1 if payload.is_retry else 0,
    )
    db.add(ans)
    log_mistakes_for_profile(db, profile.id, payload.user_answer, source_mode=f"mock_{session.track}")

    # Inject dynamic follow-up if this wasn't already a follow-up and track provides one
    if not current_q.get("is_followup", False):
        followup_text = _pick_dynamic_followup(current_q, payload.user_answer)
        if followup_text and len(queue) < 9:
            queue.insert(
                idx + 1,
                {
                    "id": f"{current_q['id']}-fu",
                    "text": followup_text,
                    "followups": [],
                    "sample": current_q.get("sample", ""),
                    "is_followup": True,
                },
            )

    next_step = idx + 1
    session.question_queue_json = queue
    session.current_step = next_step
    session.evaluation_source = eval_res.get("evaluation_source", "rule_based")

    db.flush()

    if next_step >= len(queue):
        all_answers = (
            db.query(InterviewAnswer)
            .filter(InterviewAnswer.session_id == session.id)
            .all()
        )
        avg_score = round(
            sum(
                (a.relevance_score + a.grammar_score + a.clarity_score + a.structure_score + a.vocabulary_score) / 5.0
                for a in all_answers
            )
            / max(1, len(all_answers)),
            1,
        )
        retry_questions = [
            a.question_text
            for a in all_answers
            if ((a.grammar_score + a.clarity_score + a.structure_score) / 3.0) < 75.0
        ]
        summary = {
            "average_score": avg_score,
            "total_questions_answered": len(all_answers),
            "avg_relevance": round(sum(a.relevance_score for a in all_answers) / max(1, len(all_answers)), 1),
            "avg_grammar": round(sum(a.grammar_score for a in all_answers) / max(1, len(all_answers)), 1),
            "avg_clarity": round(sum(a.clarity_score for a in all_answers) / max(1, len(all_answers)), 1),
            "avg_structure": round(sum(a.structure_score for a in all_answers) / max(1, len(all_answers)), 1),
            "avg_vocabulary": round(sum(a.vocabulary_score for a in all_answers) / max(1, len(all_answers)), 1),
            "suggested_retry_questions": retry_questions[:3],
            "evaluation_source": session.evaluation_source,
        }
        session.status = "completed"
        session.score = avg_score
        session.summary_json = summary
        session.completed_at = datetime.now(timezone.utc)

    db.add(session)
    touch_profile_activity(db, profile)
    db.commit()
    db.refresh(session)

    next_q = None
    if session.status == "in_progress" and next_step < len(queue):
        q_item = queue[next_step]
        next_q = {
            "id": q_item["id"],
            "text": q_item["text"],
            "is_followup": bool(q_item.get("is_followup", False)),
        }

    return {
        "session_id": session.id,
        "status": session.status,
        "current_step": session.current_step,
        "total_planned": len(queue),
        "answer_feedback": {
            "scores": scores,
            "grammar_issues": eval_res.get("grammar_issues", []),
            "suggestions": eval_res.get("suggestions", []),
            "tanglish_tips": eval_res.get("tanglish_tips", []),
            "improved_version": eval_res.get("improved_version", ""),
            "sample_reference": current_q.get("sample", ""),
        },
        "next_question": next_q,
        "final_summary": session.summary_json if session.status == "completed" else None,
    }


@router.get("/mock-interviews/sessions")
def list_interview_sessions(
    limit: int = 20,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(InterviewSession)
        .filter(InterviewSession.profile_id == profile.id)
        .order_by(InterviewSession.created_at.desc())
        .limit(min(limit, 50))
        .all()
    )
    return [
        {
            "id": r.id,
            "track": r.track,
            "role": r.role,
            "status": r.status,
            "score": r.score,
            "summary": r.summary_json,
            "evaluation_source": r.evaluation_source,
            "created_at": r.created_at.isoformat(),
            "completed_at": r.completed_at.isoformat() if r.completed_at else None,
        }
        for r in rows
    ]


@router.get("/mock-interviews/{session_id}")
def get_interview_session_detail(
    session_id: int,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    session = (
        db.query(InterviewSession)
        .filter(InterviewSession.id == session_id, InterviewSession.profile_id == profile.id)
        .first()
    )
    if not session:
        raise HTTPException(status_code=404, detail="Interview session not found")

    answers = (
        db.query(InterviewAnswer)
        .filter(InterviewAnswer.session_id == session.id)
        .order_by(InterviewAnswer.id.asc())
        .all()
    )
    return {
        "id": session.id,
        "track": session.track,
        "role": session.role,
        "status": session.status,
        "score": session.score,
        "summary": session.summary_json,
        "answers": [
            {
                "id": a.id,
                "question_text": a.question_text,
                "user_answer": a.user_answer,
                "is_followup": a.is_followup,
                "relevance_score": a.relevance_score,
                "grammar_score": a.grammar_score,
                "clarity_score": a.clarity_score,
                "structure_score": a.structure_score,
                "vocabulary_score": a.vocabulary_score,
                "improved_version": a.improved_version,
                "feedback": a.feedback_json,
            }
            for a in answers
        ],
    }
