from typing import Any, Dict, List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.api.deps import get_active_profile, touch_profile_activity
from app.core.database import get_db
from app.models.models import (
    EmailAttempt,
    LearnerProfile,
    ProgressRecord,
    Question,
    QuizAttempt,
    TypingAttempt,
)
from app.schemas.schemas import (
    EmailEvaluateRequest,
    QuizSubmitRequest,
    TypingAttemptCreate,
)
from app.services.evaluator import evaluate_email

router = APIRouter(prefix="/api", tags=["Assessments, Typing & Email"])


@router.get("/questions")
def get_questions(
    category: Optional[str] = Query(default=None),
    topic: Optional[str] = Query(default=None),
    difficulty: Optional[str] = Query(default=None),
    limit: int = Query(default=25, ge=1, le=100),
    db: Session = Depends(get_db),
):
    query = db.query(Question)
    if category and category != "all":
        query = query.filter(Question.category == category)
    if topic and topic != "all":
        query = query.filter(Question.topic == topic)
    if difficulty and difficulty != "all":
        query = query.filter(Question.difficulty == difficulty)

    rows = query.limit(limit).all()
    return [
        {
            "id": q.id,
            "category": q.category,
            "topic": q.topic,
            "difficulty": q.difficulty,
            "question_type": q.question_type,
            "prompt": q.prompt,
            "options": q.options_json,
        }
        for q in rows
    ]


@router.post("/quizzes/submit")
def submit_quiz(
    payload: QuizSubmitRequest,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    q_ids = [a.question_id for a in payload.answers]
    questions = db.query(Question).filter(Question.id.in_(q_ids)).all()
    q_map = {q.id: q for q in questions}

    if not q_map:
        raise HTTPException(status_code=400, detail="No valid questions found for submission")

    correct_count = 0
    detailed_review: List[Dict[str, Any]] = []
    topic_misses: Dict[str, int] = {}

    for item in payload.answers:
        q = q_map.get(item.question_id)
        if not q:
            continue
        is_correct = item.selected_answer.strip().lower() == q.correct_answer.strip().lower()
        if is_correct:
            correct_count += 1
        else:
            topic_misses[q.topic] = topic_misses.get(q.topic, 0) + 1

        detailed_review.append(
            {
                "question_id": q.id,
                "topic": q.topic,
                "prompt": q.prompt,
                "selected_answer": item.selected_answer,
                "correct_answer": q.correct_answer,
                "is_correct": is_correct,
                "explanation": q.explanation,
                "tanglish_note": q.tanglish_note,
            }
        )

    total = len(detailed_review)
    accuracy = round((correct_count / total) * 100.0, 1) if total > 0 else 0.0
    weak_topics = sorted(topic_misses.keys(), key=lambda t: topic_misses[t], reverse=True)

    attempt = QuizAttempt(
        profile_id=profile.id,
        category=payload.category,
        topic=payload.topic,
        difficulty=payload.difficulty,
        score=correct_count,
        total_questions=total,
        accuracy_pct=accuracy,
        time_taken_sec=payload.time_taken_sec,
        answers_json=detailed_review,
        weak_topics_json=weak_topics,
    )
    db.add(attempt)

    # Also update grammar/walkin lesson progress automatically when topic matches
    if payload.category == "grammar" and payload.topic != "all":
        lesson_slug = f"grammar-{payload.topic}"
        prog = (
            db.query(ProgressRecord)
            .filter(
                ProgressRecord.profile_id == profile.id,
                ProgressRecord.module_slug == "english-grammar",
                ProgressRecord.lesson_slug == lesson_slug,
            )
            .first()
        )
        if not prog:
            prog = ProgressRecord(
                profile_id=profile.id,
                module_slug="english-grammar",
                lesson_slug=lesson_slug,
            )
        prog.status = "completed" if accuracy >= 60 else "in_progress"
        prog.score = accuracy
        prog.time_spent_sec = (prog.time_spent_sec or 0) + payload.time_taken_sec
        db.add(prog)

    touch_profile_activity(db, profile)
    db.commit()
    db.refresh(attempt)

    return {
        "attempt_id": attempt.id,
        "score": correct_count,
        "total_questions": total,
        "accuracy_pct": accuracy,
        "time_taken_sec": payload.time_taken_sec,
        "weak_topics": weak_topics,
        "review": detailed_review,
        "created_at": attempt.created_at.isoformat(),
    }


@router.get("/quizzes/history")
def get_quiz_history(
    category: Optional[str] = None,
    limit: int = 30,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    query = db.query(QuizAttempt).filter(QuizAttempt.profile_id == profile.id)
    if category:
        query = query.filter(QuizAttempt.category == category)
    rows = query.order_by(QuizAttempt.created_at.desc()).limit(min(limit, 100)).all()
    return [
        {
            "id": r.id,
            "category": r.category,
            "topic": r.topic,
            "difficulty": r.difficulty,
            "score": r.score,
            "total_questions": r.total_questions,
            "accuracy_pct": r.accuracy_pct,
            "time_taken_sec": r.time_taken_sec,
            "weak_topics": r.weak_topics_json,
            "created_at": r.created_at.isoformat(),
        }
        for r in rows
    ]


@router.post("/typing/attempts")
def save_typing_attempt(
    payload: TypingAttemptCreate,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    attempt = TypingAttempt(
        profile_id=profile.id,
        duration_sec=payload.duration_sec,
        wpm=round(payload.wpm, 1),
        accuracy_pct=round(payload.accuracy_pct, 1),
        chars_typed=payload.chars_typed,
        errors_count=payload.errors_count,
        prompt_title=payload.prompt_title,
    )
    db.add(attempt)
    touch_profile_activity(db, profile)
    db.commit()
    db.refresh(attempt)
    return {
        "id": attempt.id,
        "duration_sec": attempt.duration_sec,
        "wpm": attempt.wpm,
        "accuracy_pct": attempt.accuracy_pct,
        "chars_typed": attempt.chars_typed,
        "errors_count": attempt.errors_count,
        "prompt_title": attempt.prompt_title,
        "created_at": attempt.created_at.isoformat(),
    }


@router.get("/typing/attempts")
def list_typing_attempts(
    limit: int = 30,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(TypingAttempt)
        .filter(TypingAttempt.profile_id == profile.id)
        .order_by(TypingAttempt.created_at.desc())
        .limit(min(limit, 100))
        .all()
    )
    return [
        {
            "id": r.id,
            "duration_sec": r.duration_sec,
            "wpm": r.wpm,
            "accuracy_pct": r.accuracy_pct,
            "chars_typed": r.chars_typed,
            "errors_count": r.errors_count,
            "prompt_title": r.prompt_title,
            "created_at": r.created_at.isoformat(),
        }
        for r in rows
    ]


@router.post("/email/evaluate")
def evaluate_and_save_email(
    payload: EmailEvaluateRequest,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    result = evaluate_email(
        subject=payload.subject,
        body=payload.body,
        scenario_keywords=payload.keywords,
    )
    attempt = EmailAttempt(
        profile_id=profile.id,
        scenario_id=payload.scenario_id,
        scenario_title=payload.scenario_title,
        subject=payload.subject,
        body=payload.body,
        tone_score=result["tone_score"],
        clarity_score=result["clarity_score"],
        grammar_score=result["grammar_score"],
        structure_score=result["structure_score"],
        overall_score=result["overall_score"],
        feedback_json=result,
    )
    db.add(attempt)
    touch_profile_activity(db, profile)
    db.commit()
    db.refresh(attempt)
    return {"attempt_id": attempt.id, "evaluation": result, "created_at": attempt.created_at.isoformat()}


@router.get("/email/history")
def list_email_history(
    limit: int = 20,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(EmailAttempt)
        .filter(EmailAttempt.profile_id == profile.id)
        .order_by(EmailAttempt.created_at.desc())
        .limit(min(limit, 50))
        .all()
    )
    return [
        {
            "id": r.id,
            "scenario_id": r.scenario_id,
            "scenario_title": r.scenario_title,
            "subject": r.subject,
            "overall_score": r.overall_score,
            "tone_score": r.tone_score,
            "clarity_score": r.clarity_score,
            "grammar_score": r.grammar_score,
            "structure_score": r.structure_score,
            "feedback": r.feedback_json,
            "created_at": r.created_at.isoformat(),
        }
        for r in rows
    ]
