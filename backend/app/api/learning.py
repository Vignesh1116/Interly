import base64
import os
import uuid
from pathlib import Path
from typing import Any, Dict, List

from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session

from app.api.deps import get_active_profile, touch_profile_activity
from app.core.database import get_db
from app.models.models import LearnerProfile, ProgressRecord, SpeakingAttempt
from app.schemas.schemas import ProgressUpsert, SpeakingEvaluateRequest
from app.seed.communication_data import (
    FLUENCY_BUILDER_MODES,
    OWN_TOPIC_LIBRARY,
    SPEAKING_FRAMEWORK,
    THINK_IN_ENGLISH_LEVELS,
    UNEXPECTED_QUESTION_POOL,
)
from app.seed.grammar_data import GRAMMAR_TOPICS
from app.seed.interviews_data import (
    HR_QUESTION_BANK,
    SEVEN_DAY_PROGRAMME,
    WALKIN_ROLE_TRACKS,
)
from app.seed.labs_data import (
    CONFUSED_WORDS,
    CONTEXTUAL_VOCABULARY,
    EMAIL_SCENARIOS,
    ERROR_CORRECTION_CHALLENGES,
    GD_PHRASES,
    GD_TOPICS,
    LISTENING_EXERCISES,
    PARAGRAPH_WRITING_PROMPTS,
    SENTENCE_EXPANSION_EXERCISES,
    SENTENCE_LAB_DRILLS,
    SENTENCE_REARRANGEMENT_PUZZLES,
    SITUATION_CONSTRUCTION_DRILLS,
    STRESS_LESSONS,
    TYPING_PASSAGES,
)
from app.services.adaptive_engine import compute_adaptive_profile
from app.services.ai_provider import get_ai_provider
from app.services.mistake_analyzer import log_mistakes_for_profile

router = APIRouter(prefix="/api", tags=["Learning & Speaking Studio"])

PRIVATE_AUDIO_DIR = Path(__file__).resolve().parents[2] / "private_audio"
PRIVATE_AUDIO_DIR.mkdir(parents=True, exist_ok=True)


@router.get("/content/overview")
def get_content_overview(
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
) -> Dict[str, Any]:
    """Return all structured learning curricula plus the active learner's progress map."""
    progress_rows = (
        db.query(ProgressRecord)
        .filter(ProgressRecord.profile_id == profile.id)
        .all()
    )
    progress_map = {
        f"{p.module_slug}:{p.lesson_slug}": {
            "status": p.status,
            "score": p.score,
            "time_spent_sec": p.time_spent_sec,
            "notes": p.notes,
            "updated_at": p.updated_at.isoformat() if p.updated_at else None,
        }
        for p in progress_rows
    }

    grammar_summary = [
        {
            "slug": g["slug"],
            "title": g["title"],
            "level": g["level"],
            "tanglish_explanation": g["tanglish_explanation"],
            "english_rule": g["english_rule"],
            "examples": g["examples"],
            "question_count": len(g["questions"]),
        }
        for g in GRAMMAR_TOPICS
    ]

    return {
        "think_in_english": THINK_IN_ENGLISH_LEVELS,
        "own_topics": OWN_TOPIC_LIBRARY,
        "speaking_framework": SPEAKING_FRAMEWORK,
        "fluency_modes": FLUENCY_BUILDER_MODES,
        "grammar_topics": grammar_summary,
        "sentence_lab": {
            "drills": SENTENCE_LAB_DRILLS,
            "expansions": SENTENCE_EXPANSION_EXERCISES,
            "rearrangements": SENTENCE_REARRANGEMENT_PUZZLES,
            "error_corrections": ERROR_CORRECTION_CHALLENGES,
            "situations": SITUATION_CONSTRUCTION_DRILLS,
            "paragraphs": PARAGRAPH_WRITING_PROMPTS,
        },
        "listening": {
            "exercises": LISTENING_EXERCISES,
            "confused_words": CONFUSED_WORDS,
            "stress_lessons": STRESS_LESSONS,
            "contextual_vocabulary": CONTEXTUAL_VOCABULARY,
        },
        "unexpected_questions": UNEXPECTED_QUESTION_POOL,
        "adaptive_state": compute_adaptive_profile(db, profile),
        "walkin_tracks": WALKIN_ROLE_TRACKS,
        "hr_questions": HR_QUESTION_BANK,
        "typing_passages": TYPING_PASSAGES,
        "email_scenarios": EMAIL_SCENARIOS,
        "gd": {
            "topics": GD_TOPICS,
            "phrases": GD_PHRASES,
        },
        "seven_day_programme": SEVEN_DAY_PROGRAMME,
        "progress": progress_map,
    }


@router.get("/progress")
def get_progress(
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(ProgressRecord)
        .filter(ProgressRecord.profile_id == profile.id)
        .order_by(ProgressRecord.updated_at.desc())
        .all()
    )
    return [
        {
            "id": r.id,
            "module_slug": r.module_slug,
            "lesson_slug": r.lesson_slug,
            "status": r.status,
            "score": r.score,
            "time_spent_sec": r.time_spent_sec,
            "notes": r.notes,
            "updated_at": r.updated_at.isoformat() if r.updated_at else None,
        }
        for r in rows
    ]


@router.post("/progress")
def upsert_progress(
    payload: ProgressUpsert,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    row = (
        db.query(ProgressRecord)
        .filter(
            ProgressRecord.profile_id == profile.id,
            ProgressRecord.module_slug == payload.module_slug,
            ProgressRecord.lesson_slug == payload.lesson_slug,
        )
        .first()
    )
    if not row:
        row = ProgressRecord(
            profile_id=profile.id,
            module_slug=payload.module_slug,
            lesson_slug=payload.lesson_slug,
        )
    row.status = payload.status
    if payload.score is not None:
        row.score = payload.score
    row.time_spent_sec = (row.time_spent_sec or 0) + payload.time_spent_sec
    if payload.notes:
        row.notes = payload.notes

    db.add(row)
    touch_profile_activity(db, profile)
    db.commit()
    db.refresh(row)
    return {
        "id": row.id,
        "module_slug": row.module_slug,
        "lesson_slug": row.lesson_slug,
        "status": row.status,
        "score": row.score,
        "time_spent_sec": row.time_spent_sec,
    }


@router.post("/speaking/evaluate-and-save")
def evaluate_and_save_speaking(
    payload: SpeakingEvaluateRequest,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    combined_text = (payload.transcript or "").strip() or (payload.written_response or "").strip()

    audio_path = ""
    has_audio = False
    if payload.audio_base64:
        try:
            raw_b64 = payload.audio_base64.split(",")[-1]
            audio_bytes = base64.b64decode(raw_b64)
            if len(audio_bytes) <= 8 * 1024 * 1024:  # 8MB safety limit
                ext = "webm" if "webm" in payload.audio_mime_type else "ogg"
                prof_dir = PRIVATE_AUDIO_DIR / f"profile_{profile.id}"
                prof_dir.mkdir(parents=True, exist_ok=True)
                fname = f"{uuid.uuid4().hex}.{ext}"
                target = prof_dir / fname
                target.write_bytes(audio_bytes)
                audio_path = f"profile_{profile.id}/{fname}"
                has_audio = True
        except Exception:
            has_audio = False

    provider = get_ai_provider()
    eval_result = provider.evaluate_response(
        text=combined_text,
        context_prompt=payload.prompt or payload.topic_title,
        duration_sec=payload.duration_sec,
        target_duration_sec=payload.target_duration_sec,
        pause_count=payload.pause_count,
        has_audio=has_audio,
        expected_keywords=payload.expected_keywords,
        framework_mode=payload.framework_mode,
    )

    measured = eval_result["measured_metrics"]
    scores = eval_result["scores"]

    attempt = SpeakingAttempt(
        profile_id=profile.id,
        mode=payload.mode,
        topic_id=payload.topic_id,
        topic_title=payload.topic_title,
        prompt=payload.prompt,
        framework_used=payload.framework_used,
        duration_sec=payload.duration_sec,
        target_duration_sec=payload.target_duration_sec,
        transcript=payload.transcript,
        written_response=payload.written_response,
        has_audio=has_audio,
        audio_mime_type=payload.audio_mime_type,
        audio_file_path=audio_path,
        wpm=measured.get("wpm") or 0.0,
        filler_words_count=measured.get("filler_words_count", 0),
        filler_words_json=measured.get("filler_words_breakdown", {}),
        pause_count=payload.pause_count or 0,
        vocabulary_variety_score=eval_result.get("vocabulary_variety_pct", 0.0),
        grammar_issues_json=eval_result.get("grammar_issues", []),
        feedback_json=eval_result,
        overall_score=scores.get("overall", 0.0),
        evaluation_source=eval_result.get("evaluation_source", "rule_based"),
    )
    db.add(attempt)
    if combined_text:
        log_mistakes_for_profile(db, profile.id, combined_text, source_mode=payload.mode)
    touch_profile_activity(db, profile)
    db.commit()
    db.refresh(attempt)

    return {
        "attempt_id": attempt.id,
        "has_audio": has_audio,
        "evaluation": eval_result,
        "created_at": attempt.created_at.isoformat(),
    }


@router.get("/speaking/history")
def get_speaking_history(
    mode: str = "",
    limit: int = 30,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    query = db.query(SpeakingAttempt).filter(SpeakingAttempt.profile_id == profile.id)
    if mode:
        query = query.filter(SpeakingAttempt.mode == mode)
    rows = query.order_by(SpeakingAttempt.created_at.desc()).limit(min(limit, 100)).all()
    return [
        {
            "id": r.id,
            "mode": r.mode,
            "topic_id": r.topic_id,
            "topic_title": r.topic_title,
            "duration_sec": r.duration_sec,
            "target_duration_sec": r.target_duration_sec,
            "transcript": r.transcript,
            "written_response": r.written_response,
            "has_audio": r.has_audio,
            "wpm": r.wpm,
            "filler_words_count": r.filler_words_count,
            "overall_score": r.overall_score,
            "evaluation_source": r.evaluation_source,
            "feedback": r.feedback_json,
            "created_at": r.created_at.isoformat(),
        }
        for r in rows
    ]


@router.get("/speaking/{attempt_id}/audio")
def get_private_speaking_audio(
    attempt_id: int,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    attempt = (
        db.query(SpeakingAttempt)
        .filter(SpeakingAttempt.id == attempt_id, SpeakingAttempt.profile_id == profile.id)
        .first()
    )
    if not attempt or not attempt.has_audio or not attempt.audio_file_path:
        raise HTTPException(status_code=404, detail="Audio recording not found")
    target = (PRIVATE_AUDIO_DIR / attempt.audio_file_path).resolve()
    if not str(target).startswith(str(PRIVATE_AUDIO_DIR.resolve())) or not target.exists():
        raise HTTPException(status_code=404, detail="Audio file unavailable")
    return FileResponse(target, media_type=attempt.audio_mime_type or "audio/webm")
