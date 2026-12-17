from datetime import date, datetime, timezone
from sqlalchemy import (
    Boolean,
    Column,
    Date,
    DateTime,
    Float,
    ForeignKey,
    Integer,
    JSON,
    String,
    Text,
    UniqueConstraint,
)
from sqlalchemy.orm import relationship

from app.core.database import Base


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, nullable=False, index=True)
    full_name = Column(String(120), nullable=False)
    hashed_password = Column(String(255), nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)

    profiles = relationship(
        "LearnerProfile", back_populates="user", cascade="all, delete-orphan"
    )


class LearnerProfile(Base):
    __tablename__ = "learner_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    name = Column(String(100), nullable=False)
    role_label = Column(String(60), default="Learner", nullable=False)  # e.g., "Me", "My Friend"
    avatar_color = Column(String(32), default="#1E40AF", nullable=False)
    bio = Column(Text, default="", nullable=False)
    personal_intro = Column(Text, default="", nullable=False)
    education = Column(String(160), default="", nullable=False)
    hometown = Column(String(120), default="", nullable=False)
    target_roles = Column(JSON, default=list, nullable=False)
    weekly_walkin_slots = Column(Integer, default=2, nullable=False)
    daily_goal_minutes = Column(Integer, default=45, nullable=False)
    streak_days = Column(Integer, default=0, nullable=False)
    last_active_date = Column(Date, nullable=True)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)

    user = relationship("User", back_populates="profiles")
    quiz_attempts = relationship("QuizAttempt", back_populates="profile", cascade="all, delete-orphan")
    speaking_attempts = relationship("SpeakingAttempt", back_populates="profile", cascade="all, delete-orphan")
    interview_sessions = relationship("InterviewSession", back_populates="profile", cascade="all, delete-orphan")
    progress_records = relationship("ProgressRecord", back_populates="profile", cascade="all, delete-orphan")
    walkin_interviews = relationship("WalkInInterview", back_populates="profile", cascade="all, delete-orphan")
    daily_plans = relationship("DailyPlan", back_populates="profile", cascade="all, delete-orphan")
    typing_attempts = relationship("TypingAttempt", back_populates="profile", cascade="all, delete-orphan")
    email_attempts = relationship("EmailAttempt", back_populates="profile", cascade="all, delete-orphan")
    grammar_mistakes = relationship("GrammarMistakeRecord", back_populates="profile", cascade="all, delete-orphan")


class LearningModule(Base):
    __tablename__ = "learning_modules"

    id = Column(Integer, primary_key=True, index=True)
    slug = Column(String(120), unique=True, nullable=False, index=True)
    title = Column(String(200), nullable=False)
    category = Column(String(80), nullable=False, index=True)  # communication, grammar, sentence_lab, listening, walkin, hr, gd
    description = Column(Text, default="", nullable=False)
    order_index = Column(Integer, default=0, nullable=False)

    lessons = relationship("Lesson", back_populates="module", cascade="all, delete-orphan")


class Lesson(Base):
    __tablename__ = "lessons"

    id = Column(Integer, primary_key=True, index=True)
    module_id = Column(Integer, ForeignKey("learning_modules.id", ondelete="CASCADE"), nullable=False, index=True)
    slug = Column(String(140), unique=True, nullable=False, index=True)
    title = Column(String(220), nullable=False)
    level = Column(String(40), default="beginner", nullable=False)
    tanglish_explanation = Column(Text, default="", nullable=False)
    english_rule = Column(Text, default="", nullable=False)
    content_json = Column(JSON, default=dict, nullable=False)
    order_index = Column(Integer, default=0, nullable=False)

    module = relationship("LearningModule", back_populates="lessons")
    exercises = relationship("Exercise", back_populates="lesson", cascade="all, delete-orphan")


class Exercise(Base):
    __tablename__ = "exercises"

    id = Column(Integer, primary_key=True, index=True)
    lesson_id = Column(Integer, ForeignKey("lessons.id", ondelete="CASCADE"), nullable=False, index=True)
    exercise_type = Column(String(60), nullable=False)  # think_in_english, sentence_build, listening, scenario, roleplay
    prompt = Column(Text, nullable=False)
    tanglish_hint = Column(Text, default="", nullable=False)
    data_json = Column(JSON, default=dict, nullable=False)
    order_index = Column(Integer, default=0, nullable=False)

    lesson = relationship("Lesson", back_populates="exercises")


class Question(Base):
    __tablename__ = "questions"

    id = Column(Integer, primary_key=True, index=True)
    category = Column(String(60), nullable=False, index=True)  # grammar, verbal, quant, logical, listening, walkin_role
    topic = Column(String(100), nullable=False, index=True)
    difficulty = Column(String(20), default="medium", nullable=False, index=True)  # easy, medium, hard
    question_type = Column(String(30), default="mcq", nullable=False)  # mcq, written
    prompt = Column(Text, nullable=False)
    options_json = Column(JSON, default=list, nullable=False)
    correct_answer = Column(Text, nullable=False)
    explanation = Column(Text, default="", nullable=False)
    tanglish_note = Column(Text, default="", nullable=False)


class QuizAttempt(Base):
    __tablename__ = "quiz_attempts"

    id = Column(Integer, primary_key=True, index=True)
    profile_id = Column(Integer, ForeignKey("learner_profiles.id", ondelete="CASCADE"), nullable=False, index=True)
    category = Column(String(60), nullable=False, index=True)
    topic = Column(String(100), nullable=False)
    difficulty = Column(String(20), default="mixed", nullable=False)
    score = Column(Integer, nullable=False)
    total_questions = Column(Integer, nullable=False)
    accuracy_pct = Column(Float, nullable=False)
    time_taken_sec = Column(Integer, default=0, nullable=False)
    answers_json = Column(JSON, default=list, nullable=False)
    weak_topics_json = Column(JSON, default=list, nullable=False)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)

    profile = relationship("LearnerProfile", back_populates="quiz_attempts")


class SpeakingAttempt(Base):
    __tablename__ = "speaking_attempts"

    id = Column(Integer, primary_key=True, index=True)
    profile_id = Column(Integer, ForeignKey("learner_profiles.id", ondelete="CASCADE"), nullable=False, index=True)
    mode = Column(String(60), nullable=False, index=True)  # own_topic, think_english, framework, fluency, hr_practice, gd, sentence_lab
    topic_id = Column(String(100), default="", nullable=False)
    topic_title = Column(String(220), nullable=False)
    prompt = Column(Text, default="", nullable=False)
    framework_used = Column(String(80), default="", nullable=False)
    duration_sec = Column(Integer, default=0, nullable=False)
    target_duration_sec = Column(Integer, default=60, nullable=False)
    transcript = Column(Text, default="", nullable=False)
    written_response = Column(Text, default="", nullable=False)
    has_audio = Column(Boolean, default=False, nullable=False)
    audio_mime_type = Column(String(80), default="", nullable=False)
    audio_file_path = Column(String(300), default="", nullable=False)
    wpm = Column(Float, default=0.0, nullable=False)
    filler_words_count = Column(Integer, default=0, nullable=False)
    filler_words_json = Column(JSON, default=dict, nullable=False)
    pause_count = Column(Integer, default=0, nullable=False)
    vocabulary_variety_score = Column(Float, default=0.0, nullable=False)
    grammar_issues_json = Column(JSON, default=list, nullable=False)
    feedback_json = Column(JSON, default=dict, nullable=False)
    overall_score = Column(Float, default=0.0, nullable=False)
    evaluation_source = Column(String(30), default="rule_based", nullable=False)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)

    profile = relationship("LearnerProfile", back_populates="speaking_attempts")


class InterviewSession(Base):
    __tablename__ = "interview_sessions"

    id = Column(Integer, primary_key=True, index=True)
    profile_id = Column(Integer, ForeignKey("learner_profiles.id", ondelete="CASCADE"), nullable=False, index=True)
    track = Column(String(80), nullable=False, index=True)  # hr, voice, non_voice, ar_caller, customer_support, tech_support, communication, final
    role = Column(String(120), nullable=False)
    mode = Column(String(40), default="standard", nullable=False)
    status = Column(String(30), default="in_progress", nullable=False)  # in_progress, completed
    current_step = Column(Integer, default=0, nullable=False)
    question_queue_json = Column(JSON, default=list, nullable=False)
    score = Column(Float, default=0.0, nullable=False)
    summary_json = Column(JSON, default=dict, nullable=False)
    evaluation_source = Column(String(30), default="rule_based", nullable=False)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)
    completed_at = Column(DateTime(timezone=True), nullable=True)

    profile = relationship("LearnerProfile", back_populates="interview_sessions")
    answers = relationship("InterviewAnswer", back_populates="session", cascade="all, delete-orphan")


class InterviewAnswer(Base):
    __tablename__ = "interview_answers"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(Integer, ForeignKey("interview_sessions.id", ondelete="CASCADE"), nullable=False, index=True)
    profile_id = Column(Integer, ForeignKey("learner_profiles.id", ondelete="CASCADE"), nullable=False, index=True)
    question_id = Column(String(100), default="", nullable=False)
    question_text = Column(Text, nullable=False)
    user_answer = Column(Text, nullable=False)
    is_followup = Column(Boolean, default=False, nullable=False)
    relevance_score = Column(Float, default=0.0, nullable=False)
    grammar_score = Column(Float, default=0.0, nullable=False)
    clarity_score = Column(Float, default=0.0, nullable=False)
    structure_score = Column(Float, default=0.0, nullable=False)
    vocabulary_score = Column(Float, default=0.0, nullable=False)
    feedback_json = Column(JSON, default=dict, nullable=False)
    improved_version = Column(Text, default="", nullable=False)
    retry_count = Column(Integer, default=0, nullable=False)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)

    session = relationship("InterviewSession", back_populates="answers")


class ProgressRecord(Base):
    __tablename__ = "progress_records"
    __table_args__ = (
        UniqueConstraint("profile_id", "module_slug", "lesson_slug", name="uq_profile_module_lesson"),
    )

    id = Column(Integer, primary_key=True, index=True)
    profile_id = Column(Integer, ForeignKey("learner_profiles.id", ondelete="CASCADE"), nullable=False, index=True)
    module_slug = Column(String(120), nullable=False, index=True)
    lesson_slug = Column(String(140), nullable=False, index=True)
    status = Column(String(30), default="in_progress", nullable=False)  # not_started, in_progress, completed
    score = Column(Float, nullable=True)
    time_spent_sec = Column(Integer, default=0, nullable=False)
    notes = Column(Text, default="", nullable=False)
    updated_at = Column(DateTime(timezone=True), default=utcnow, onupdate=utcnow, nullable=False)

    profile = relationship("LearnerProfile", back_populates="progress_records")


class WalkInInterview(Base):
    __tablename__ = "walkin_interviews"

    id = Column(Integer, primary_key=True, index=True)
    profile_id = Column(Integer, ForeignKey("learner_profiles.id", ondelete="CASCADE"), nullable=False, index=True)
    slot_label = Column(String(60), default="Walk-in Slot", nullable=False)
    company_name = Column(String(160), default="", nullable=False)
    job_role = Column(String(140), default="", nullable=False)
    interview_datetime = Column(String(80), default="", nullable=False)
    location = Column(String(200), default="", nullable=False)
    job_description = Column(Text, default="", nullable=False)
    expected_salary = Column(String(80), default="", nullable=False)
    shift_details = Column(String(120), default="", nullable=False)
    required_skills_json = Column(JSON, default=list, nullable=False)
    checklist_json = Column(JSON, default=list, nullable=False)
    status = Column(String(40), default="planned", nullable=False)  # planned, preparing, attended, selected, rejected, rescheduled
    outcome = Column(String(120), default="", nullable=False)
    questions_asked_json = Column(JSON, default=list, nullable=False)
    reflection_json = Column(JSON, default=dict, nullable=False)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)
    updated_at = Column(DateTime(timezone=True), default=utcnow, onupdate=utcnow, nullable=False)

    profile = relationship("LearnerProfile", back_populates="walkin_interviews")


class DailyPlan(Base):
    __tablename__ = "daily_plans"
    __table_args__ = (
        UniqueConstraint("profile_id", "day_number", name="uq_profile_day"),
    )

    id = Column(Integer, primary_key=True, index=True)
    profile_id = Column(Integer, ForeignKey("learner_profiles.id", ondelete="CASCADE"), nullable=False, index=True)
    day_number = Column(Integer, nullable=False)  # 1..7
    title = Column(String(160), nullable=False)
    completed_tasks_json = Column(JSON, default=list, nullable=False)
    assessment_score = Column(Float, nullable=True)
    revision_notes = Column(Text, default="", nullable=False)
    repeat_count = Column(Integer, default=0, nullable=False)
    status = Column(String(30), default="not_started", nullable=False)  # not_started, in_progress, completed
    updated_at = Column(DateTime(timezone=True), default=utcnow, onupdate=utcnow, nullable=False)

    profile = relationship("LearnerProfile", back_populates="daily_plans")


class TypingAttempt(Base):
    __tablename__ = "typing_attempts"

    id = Column(Integer, primary_key=True, index=True)
    profile_id = Column(Integer, ForeignKey("learner_profiles.id", ondelete="CASCADE"), nullable=False, index=True)
    duration_sec = Column(Integer, nullable=False)
    wpm = Column(Float, nullable=False)
    accuracy_pct = Column(Float, nullable=False)
    chars_typed = Column(Integer, default=0, nullable=False)
    errors_count = Column(Integer, default=0, nullable=False)
    prompt_title = Column(String(160), default="Standard Passage", nullable=False)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)

    profile = relationship("LearnerProfile", back_populates="typing_attempts")


class EmailAttempt(Base):
    __tablename__ = "email_attempts"

    id = Column(Integer, primary_key=True, index=True)
    profile_id = Column(Integer, ForeignKey("learner_profiles.id", ondelete="CASCADE"), nullable=False, index=True)
    scenario_id = Column(String(80), nullable=False)
    scenario_title = Column(String(160), nullable=False)
    subject = Column(String(220), default="", nullable=False)
    body = Column(Text, nullable=False)
    tone_score = Column(Float, default=0.0, nullable=False)
    clarity_score = Column(Float, default=0.0, nullable=False)
    grammar_score = Column(Float, default=0.0, nullable=False)
    structure_score = Column(Float, default=0.0, nullable=False)
    overall_score = Column(Float, default=0.0, nullable=False)
    feedback_json = Column(JSON, default=dict, nullable=False)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)

    profile = relationship("LearnerProfile", back_populates="email_attempts")


class GrammarMistakeRecord(Base):
    __tablename__ = "grammar_mistake_records"

    id = Column(Integer, primary_key=True, index=True)
    profile_id = Column(Integer, ForeignKey("learner_profiles.id", ondelete="CASCADE"), nullable=False, index=True)
    source_mode = Column(String(60), default="analyzer", nullable=False)
    mistake_category = Column(String(80), nullable=False, index=True)  # tense, helping_verb, subject_verb_agreement, article, preposition, word_order, vocabulary, incomplete_sentence, unnatural_expression
    rule_key = Column(String(120), nullable=False, index=True)
    original_sentence = Column(Text, nullable=False)
    corrected_sentence = Column(Text, nullable=False)
    exact_mistake = Column(String(240), nullable=False)
    why_wrong = Column(Text, nullable=False)
    grammar_rule = Column(Text, nullable=False)
    tanglish_explanation = Column(Text, nullable=False)
    examples_json = Column(JSON, default=list, nullable=False)
    similar_exercise_json = Column(JSON, default=dict, nullable=False)
    occurrence_count = Column(Integer, default=1, nullable=False)
    mastered = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)
    last_seen_at = Column(DateTime(timezone=True), default=utcnow, onupdate=utcnow, nullable=False)

    profile = relationship("LearnerProfile", back_populates="grammar_mistakes")
