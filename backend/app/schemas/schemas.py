from datetime import date, datetime
from typing import Any, Dict, List, Optional
from pydantic import BaseModel, ConfigDict, EmailStr, Field


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class UserRegister(BaseModel):
    email: EmailStr
    full_name: str = Field(min_length=2, max_length=120)
    password: str = Field(min_length=6, max_length=128)


class UserLogin(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=128)


class ProfileCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    role_label: str = Field(default="Learner", max_length=60)
    avatar_color: str = Field(default="#1E40AF", max_length=32)
    bio: str = ""
    personal_intro: str = ""
    education: str = ""
    hometown: str = ""
    target_roles: List[str] = Field(default_factory=list)
    weekly_walkin_slots: int = Field(default=2, ge=1, le=10)
    daily_goal_minutes: int = Field(default=45, ge=10, le=360)


class ProfileUpdate(BaseModel):
    name: Optional[str] = Field(default=None, min_length=1, max_length=100)
    role_label: Optional[str] = Field(default=None, max_length=60)
    avatar_color: Optional[str] = Field(default=None, max_length=32)
    bio: Optional[str] = None
    personal_intro: Optional[str] = None
    education: Optional[str] = None
    hometown: Optional[str] = None
    target_roles: Optional[List[str]] = None
    weekly_walkin_slots: Optional[int] = Field(default=None, ge=1, le=10)
    daily_goal_minutes: Optional[int] = Field(default=None, ge=10, le=360)


class ProfileOut(BaseModel):
    id: int
    user_id: int
    name: str
    role_label: str
    avatar_color: str
    bio: str
    personal_intro: str
    education: str
    hometown: str
    target_roles: List[str]
    weekly_walkin_slots: int
    daily_goal_minutes: int
    streak_days: int
    last_active_date: Optional[date] = None

    model_config = ConfigDict(from_attributes=True)


class UserOut(BaseModel):
    id: int
    email: str
    full_name: str
    profiles: List[ProfileOut] = Field(default_factory=list)

    model_config = ConfigDict(from_attributes=True)


class ProgressUpsert(BaseModel):
    module_slug: str = Field(min_length=1, max_length=120)
    lesson_slug: str = Field(min_length=1, max_length=140)
    status: str = Field(default="completed", pattern="^(not_started|in_progress|completed)$")
    score: Optional[float] = Field(default=None, ge=0, le=100)
    time_spent_sec: int = Field(default=0, ge=0)
    notes: str = ""


class SpeakingEvaluateRequest(BaseModel):
    mode: str = Field(default="own_topic", max_length=60)
    topic_id: str = ""
    topic_title: str = Field(min_length=1, max_length=220)
    prompt: str = ""
    framework_used: str = ""
    framework_mode: bool = False
    duration_sec: int = Field(default=0, ge=0, le=1800)
    target_duration_sec: int = Field(default=60, ge=10, le=600)
    transcript: str = ""
    written_response: str = ""
    pause_count: Optional[int] = Field(default=None, ge=0)
    expected_keywords: List[str] = Field(default_factory=list)
    audio_base64: Optional[str] = None
    audio_mime_type: str = ""


class QuizAnswerItem(BaseModel):
    question_id: int
    selected_answer: str


class QuizSubmitRequest(BaseModel):
    category: str = Field(min_length=1, max_length=60)
    topic: str = Field(min_length=1, max_length=100)
    difficulty: str = "mixed"
    time_taken_sec: int = Field(default=0, ge=0)
    answers: List[QuizAnswerItem] = Field(min_length=1)


class TypingAttemptCreate(BaseModel):
    duration_sec: int = Field(ge=10, le=600)
    wpm: float = Field(ge=0, le=250)
    accuracy_pct: float = Field(ge=0, le=100)
    chars_typed: int = Field(ge=0)
    errors_count: int = Field(ge=0)
    prompt_title: str = "Standard Passage"


class EmailEvaluateRequest(BaseModel):
    scenario_id: str
    scenario_title: str
    subject: str = ""
    body: str = Field(min_length=5)
    keywords: List[str] = Field(default_factory=list)


class MockInterviewStartRequest(BaseModel):
    track: str = Field(min_length=1, max_length=80)
    mode: str = "standard"


class MockInterviewAnswerRequest(BaseModel):
    user_answer: str = Field(min_length=1)
    duration_sec: int = Field(default=0, ge=0)
    is_retry: bool = False


class DailyPlanUpdate(BaseModel):
    completed_tasks: Optional[List[str]] = None
    assessment_score: Optional[float] = Field(default=None, ge=0, le=100)
    revision_notes: Optional[str] = None
    status: Optional[str] = Field(default=None, pattern="^(not_started|in_progress|completed)$")
    increment_repeat: bool = False


class WalkInCreateOrUpdate(BaseModel):
    slot_label: Optional[str] = None
    company_name: Optional[str] = None
    job_role: Optional[str] = None
    interview_datetime: Optional[str] = None
    location: Optional[str] = None
    job_description: Optional[str] = None
    expected_salary: Optional[str] = None
    shift_details: Optional[str] = None
    required_skills_json: Optional[List[str]] = None
    checklist_json: Optional[List[Dict[str, Any]]] = None
    status: Optional[str] = None
    outcome: Optional[str] = None
    questions_asked_json: Optional[List[str]] = None
    reflection_json: Optional[Dict[str, Any]] = None
