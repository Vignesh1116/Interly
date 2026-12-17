from datetime import datetime, timedelta, timezone
from typing import Any, Dict, List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.deps import get_active_profile, touch_profile_activity
from app.core.database import get_db
from app.models.models import (
    DailyPlan,
    EmailAttempt,
    InterviewSession,
    LearnerProfile,
    ProgressRecord,
    QuizAttempt,
    SpeakingAttempt,
    TypingAttempt,
    WalkInInterview,
)
from app.schemas.schemas import DailyPlanUpdate, WalkInCreateOrUpdate
from app.seed.interviews_data import SEVEN_DAY_PROGRAMME
from app.seed.seeder import DEFAULT_PRE_INTERVIEW_CHECKLIST
from app.services.adaptive_engine import compute_adaptive_profile

router = APIRouter(prefix="/api", tags=["7-Day Programme, Walk-in Planner & Analytics"])


@router.get("/seven-day")
def get_seven_day_programme(
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    plans = {
        p.day_number: p
        for p in db.query(DailyPlan).filter(DailyPlan.profile_id == profile.id).all()
    }
    output = []
    for day_def in SEVEN_DAY_PROGRAMME:
        p = plans.get(day_def["day"])
        output.append(
            {
                **day_def,
                "completed_tasks": p.completed_tasks_json if p else [],
                "assessment_score": p.assessment_score if p else None,
                "revision_notes": p.revision_notes if p else "",
                "repeat_count": p.repeat_count if p else 0,
                "status": p.status if p else "not_started",
            }
        )
    return output


@router.put("/seven-day/{day_number}")
def update_seven_day_plan(
    day_number: int,
    payload: DailyPlanUpdate,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    if day_number < 1 or day_number > 7:
        raise HTTPException(status_code=400, detail="Day number must be between 1 and 7")

    plan = (
        db.query(DailyPlan)
        .filter(DailyPlan.profile_id == profile.id, DailyPlan.day_number == day_number)
        .first()
    )
    if not plan:
        day_def = next((d for d in SEVEN_DAY_PROGRAMME if d["day"] == day_number), None)
        plan = DailyPlan(
            profile_id=profile.id,
            day_number=day_number,
            title=day_def["title"] if day_def else f"Day {day_number}",
            completed_tasks_json=[],
        )

    if payload.completed_tasks is not None:
        plan.completed_tasks_json = payload.completed_tasks
        day_def = next((d for d in SEVEN_DAY_PROGRAMME if d["day"] == day_number), None)
        total_tasks = len(day_def["tasks"]) if day_def else 1
        if len(payload.completed_tasks) >= total_tasks:
            plan.status = "completed"
        elif len(payload.completed_tasks) > 0:
            plan.status = "in_progress"
        else:
            plan.status = "not_started"

    if payload.assessment_score is not None:
        plan.assessment_score = payload.assessment_score
    if payload.revision_notes is not None:
        plan.revision_notes = payload.revision_notes
    if payload.status is not None:
        plan.status = payload.status
    if payload.increment_repeat:
        plan.repeat_count = (plan.repeat_count or 0) + 1
        plan.completed_tasks_json = []
        plan.status = "in_progress"

    db.add(plan)
    touch_profile_activity(db, profile)
    db.commit()
    db.refresh(plan)

    return {
        "day_number": plan.day_number,
        "completed_tasks": plan.completed_tasks_json,
        "assessment_score": plan.assessment_score,
        "revision_notes": plan.revision_notes,
        "repeat_count": plan.repeat_count,
        "status": plan.status,
    }


@router.get("/walkins")
def list_walkins(
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(WalkInInterview)
        .filter(WalkInInterview.profile_id == profile.id)
        .order_by(WalkInInterview.id.asc())
        .all()
    )
    return [
        {
            "id": w.id,
            "slot_label": w.slot_label,
            "company_name": w.company_name,
            "job_role": w.job_role,
            "interview_datetime": w.interview_datetime,
            "location": w.location,
            "job_description": w.job_description,
            "expected_salary": w.expected_salary,
            "shift_details": w.shift_details,
            "required_skills_json": w.required_skills_json,
            "checklist_json": w.checklist_json,
            "status": w.status,
            "outcome": w.outcome,
            "questions_asked_json": w.questions_asked_json,
            "reflection_json": w.reflection_json,
            "updated_at": w.updated_at.isoformat() if w.updated_at else None,
        }
        for w in rows
    ]


@router.post("/walkins", status_code=status.HTTP_201_CREATED)
def create_walkin(
    payload: WalkInCreateOrUpdate,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    walkin = WalkInInterview(
        profile_id=profile.id,
        slot_label=payload.slot_label or "Walk-in Interview",
        company_name=payload.company_name or "",
        job_role=payload.job_role or "",
        interview_datetime=payload.interview_datetime or "",
        location=payload.location or "",
        job_description=payload.job_description or "",
        expected_salary=payload.expected_salary or "",
        shift_details=payload.shift_details or "",
        required_skills_json=payload.required_skills_json or [],
        checklist_json=payload.checklist_json or [dict(i) for i in DEFAULT_PRE_INTERVIEW_CHECKLIST],
        status=payload.status or "planned",
        outcome=payload.outcome or "",
        questions_asked_json=payload.questions_asked_json or [],
        reflection_json=payload.reflection_json or {},
    )
    db.add(walkin)
    touch_profile_activity(db, profile)
    db.commit()
    db.refresh(walkin)
    return {"id": walkin.id, "slot_label": walkin.slot_label, "company_name": walkin.company_name}


@router.put("/walkins/{walkin_id}")
def update_walkin(
    walkin_id: int,
    payload: WalkInCreateOrUpdate,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    walkin = (
        db.query(WalkInInterview)
        .filter(WalkInInterview.id == walkin_id, WalkInInterview.profile_id == profile.id)
        .first()
    )
    if not walkin:
        raise HTTPException(status_code=404, detail="Walk-in entry not found")

    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(walkin, field, value)

    db.add(walkin)
    touch_profile_activity(db, profile)
    db.commit()
    db.refresh(walkin)
    return {
        "id": walkin.id,
        "slot_label": walkin.slot_label,
        "company_name": walkin.company_name,
        "job_role": walkin.job_role,
        "interview_datetime": walkin.interview_datetime,
        "location": walkin.location,
        "job_description": walkin.job_description,
        "expected_salary": walkin.expected_salary,
        "shift_details": walkin.shift_details,
        "required_skills_json": walkin.required_skills_json,
        "checklist_json": walkin.checklist_json,
        "status": walkin.status,
        "outcome": walkin.outcome,
        "questions_asked_json": walkin.questions_asked_json,
        "reflection_json": walkin.reflection_json,
    }


@router.delete("/walkins/{walkin_id}")
def delete_walkin(
    walkin_id: int,
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    walkin = (
        db.query(WalkInInterview)
        .filter(WalkInInterview.id == walkin_id, WalkInInterview.profile_id == profile.id)
        .first()
    )
    if not walkin:
        raise HTTPException(status_code=404, detail="Walk-in entry not found")
    db.delete(walkin)
    db.commit()
    return {"deleted": True, "id": walkin_id}


@router.get("/analytics/dashboard")
def get_dashboard_analytics(
    profile: LearnerProfile = Depends(get_active_profile),
    db: Session = Depends(get_db),
):
    """Compute real, profile-isolated metrics from actual database activity."""
    quizzes = db.query(QuizAttempt).filter(QuizAttempt.profile_id == profile.id).all()
    speeches = db.query(SpeakingAttempt).filter(SpeakingAttempt.profile_id == profile.id).all()
    interviews = (
        db.query(InterviewSession)
        .filter(InterviewSession.profile_id == profile.id, InterviewSession.status == "completed")
        .all()
    )
    typings = db.query(TypingAttempt).filter(TypingAttempt.profile_id == profile.id).all()
    emails = db.query(EmailAttempt).filter(EmailAttempt.profile_id == profile.id).all()
    progress = db.query(ProgressRecord).filter(ProgressRecord.profile_id == profile.id).all()
    daily_plans = (
        db.query(DailyPlan)
        .filter(DailyPlan.profile_id == profile.id)
        .order_by(DailyPlan.day_number.asc())
        .all()
    )
    walkins = (
        db.query(WalkInInterview)
        .filter(WalkInInterview.profile_id == profile.id)
        .order_by(WalkInInterview.id.asc())
        .all()
    )

    grammar_quizzes = [q for q in quizzes if q.category == "grammar"]
    aptitude_quizzes = [q for q in quizzes if q.category in ("verbal", "quant", "logical", "aptitude", "walkin_role")]

    grammar_accuracy = (
        round(sum(q.accuracy_pct for q in grammar_quizzes) / len(grammar_quizzes), 1)
        if grammar_quizzes
        else None
    )
    aptitude_score = (
        round(sum(q.accuracy_pct for q in aptitude_quizzes) / len(aptitude_quizzes), 1)
        if aptitude_quizzes
        else None
    )
    speaking_minutes = round(sum(s.duration_sec for s in speeches) / 60.0, 1)
    avg_speaking_score = (
        round(sum(s.overall_score for s in speeches) / len(speeches), 1)
        if speeches
        else None
    )
    mock_interview_score = (
        round(sum(i.score for i in interviews) / len(interviews), 1)
        if interviews
        else None
    )
    latest_typing_wpm = typings[-1].wpm if typings else None
    avg_typing_wpm = (
        round(sum(t.wpm for t in typings) / len(typings), 1) if typings else None
    )
    topics_completed = sum(1 for p in progress if p.status == "completed")

    # Weekly 7-day plan progress
    total_tasks = sum(len(d["tasks"]) for d in SEVEN_DAY_PROGRAMME)
    done_tasks = sum(len(p.completed_tasks_json or []) for p in daily_plans)
    weekly_progress_pct = round((done_tasks / total_tasks) * 100.0, 1) if total_tasks > 0 else 0.0

    # Overall preparation readiness score computed strictly from existing metrics
    available_components = [
        val
        for val in [grammar_accuracy, aptitude_score, avg_speaking_score, mock_interview_score]
        if val is not None
    ]
    if weekly_progress_pct > 0:
        available_components.append(weekly_progress_pct)
    overall_score = (
        round(sum(available_components) / len(available_components), 1)
        if available_components
        else 0.0
    )

    # Weak areas aggregated from quiz misses + low-scoring speaking/email attempts
    weak_counts: Dict[str, int] = {}
    for q in quizzes:
        for wt in (q.weak_topics_json or []):
            weak_counts[wt] = weak_counts.get(wt, 0) + 1
    for s in speeches:
        for issue in (s.grammar_issues_json or []):
            title = issue.get("title")
            if title:
                weak_counts[title] = weak_counts.get(title, 0) + 1
    weak_areas = [
        {"topic": k, "occurrences": v}
        for k, v in sorted(weak_counts.items(), key=lambda x: x[1], reverse=True)[:6]
    ]

    # Last 7 calendar days activity chart from real timestamps
    today = datetime.now(timezone.utc).date()
    activity_by_day: Dict[str, Dict[str, Any]] = {}
    for offset in range(6, -1, -1):
        d = today - timedelta(days=offset)
        key = d.isoformat()
        activity_by_day[key] = {
            "date": d.strftime("%b %d"),
            "speaking_min": 0.0,
            "quizzes": 0,
            "interviews": 0,
        }

    for s in speeches:
        k = s.created_at.date().isoformat()
        if k in activity_by_day:
            activity_by_day[k]["speaking_min"] = round(
                activity_by_day[k]["speaking_min"] + (s.duration_sec / 60.0), 1
            )
    for q in quizzes:
        k = q.created_at.date().isoformat()
        if k in activity_by_day:
            activity_by_day[k]["quizzes"] += 1
    for i in interviews:
        k = i.created_at.date().isoformat()
        if k in activity_by_day:
            activity_by_day[k]["interviews"] += 1

    # Today's active day in the 7-day programme (first non-completed day)
    next_day = next((p for p in daily_plans if p.status != "completed"), None)
    active_day_num = next_day.day_number if next_day else 1
    day_def = next((d for d in SEVEN_DAY_PROGRAMME if d["day"] == active_day_num), SEVEN_DAY_PROGRAMME[0])
    done_ids = set(next_day.completed_tasks_json or []) if next_day else set()
    todays_tasks = [
        {**t, "done": t["id"] in done_ids} for t in day_def["tasks"]
    ]

    upcoming_walkins = [
        {
            "id": w.id,
            "slot_label": w.slot_label,
            "company_name": w.company_name or "Unscheduled Slot",
            "job_role": w.job_role or "Select target role",
            "interview_datetime": w.interview_datetime,
            "location": w.location,
            "status": w.status,
            "checklist_done": sum(1 for c in (w.checklist_json or []) if c.get("done")),
            "checklist_total": len(w.checklist_json or []),
        }
        for w in walkins
    ]

    return {
        "profile_id": profile.id,
        "profile_name": profile.name,
        "streak_days": profile.streak_days,
        "weekly_progress_pct": weekly_progress_pct,
        "overall_preparation_score": overall_score,
        "grammar_accuracy": grammar_accuracy,
        "speaking_minutes": speaking_minutes,
        "avg_speaking_score": avg_speaking_score,
        "speaking_sessions_count": len(speeches),
        "topics_completed": topics_completed,
        "aptitude_score": aptitude_score,
        "mock_interview_score": mock_interview_score,
        "mock_interviews_completed": len(interviews),
        "latest_typing_wpm": latest_typing_wpm,
        "avg_typing_wpm": avg_typing_wpm,
        "email_attempts_count": len(emails),
        "weak_areas": weak_areas,
        "upcoming_walkins": upcoming_walkins,
        "active_day_number": active_day_num,
        "active_day_title": day_def["title"],
        "todays_tasks": todays_tasks,
        "activity_timeline": list(activity_by_day.values()),
        "typing_trend": [
            {"label": t.created_at.strftime("%b %d"), "wpm": t.wpm, "accuracy": t.accuracy_pct}
            for t in typings[-10:]
        ],
        "adaptive": compute_adaptive_profile(db, profile),
    }
