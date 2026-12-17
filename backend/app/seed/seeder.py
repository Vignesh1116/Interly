from datetime import date
from typing import List
from sqlalchemy.orm import Session

from app.core.security import hash_password
from app.models.models import (
    DailyPlan,
    Exercise,
    LearnerProfile,
    LearningModule,
    Lesson,
    Question,
    User,
    WalkInInterview,
)
from app.seed.aptitude_data import APTITUDE_QUESTIONS
from app.seed.communication_data import (
    FLUENCY_BUILDER_MODES,
    OWN_TOPIC_LIBRARY,
    SPEAKING_FRAMEWORK,
    THINK_IN_ENGLISH_LEVELS,
)
from app.seed.grammar_data import GRAMMAR_TOPICS
from app.seed.interviews_data import (
    HR_QUESTION_BANK,
    SEVEN_DAY_PROGRAMME,
    WALKIN_ROLE_TRACKS,
)
from app.seed.labs_data import (
    GD_TOPICS,
    LISTENING_EXERCISES,
    SENTENCE_LAB_DRILLS,
)

DEFAULT_PRE_INTERVIEW_CHECKLIST = [
    {"id": "chk-intro", "label": "Self-introduction practiced aloud (60–90 sec)", "done": False},
    {"id": "chk-company", "label": "Company research (domain, shifts, work culture)", "done": False},
    {"id": "chk-role", "label": "Job role & key responsibilities understood", "done": False},
    {"id": "chk-hr", "label": "Top 10 HR questions rehearsed without reading", "done": False},
    {"id": "chk-comm", "label": "2-minute spontaneous speaking warm-up completed", "done": False},
    {"id": "chk-domain", "label": "Role-specific vocabulary & scenarios revised", "done": False},
    {"id": "chk-docs", "label": "Documents ready (2 resumes, ID proof, certificates)", "done": False},
    {"id": "chk-travel", "label": "Venue route, formal attire & 20-min early arrival planned", "done": False},
]


def initialize_profile_defaults(db: Session, profile: LearnerProfile) -> None:
    """Create isolated 7-day plans and 2 default weekly walk-in interview slots for a profile."""
    existing_days = {
        p.day_number
        for p in db.query(DailyPlan).filter(DailyPlan.profile_id == profile.id).all()
    }
    for day_item in SEVEN_DAY_PROGRAMME:
        if day_item["day"] not in existing_days:
            db.add(
                DailyPlan(
                    profile_id=profile.id,
                    day_number=day_item["day"],
                    title=day_item["title"],
                    completed_tasks_json=[],
                    status="not_started",
                )
            )

    existing_walkins = (
        db.query(WalkInInterview)
        .filter(WalkInInterview.profile_id == profile.id)
        .count()
    )
    if existing_walkins == 0:
        for slot_idx in range(1, max(1, profile.weekly_walkin_slots) + 1):
            db.add(
                WalkInInterview(
                    profile_id=profile.id,
                    slot_label=f"Weekly Walk-in Slot #{slot_idx}",
                    company_name="",
                    job_role="",
                    interview_datetime="",
                    location="",
                    job_description="",
                    expected_salary="",
                    shift_details="",
                    required_skills_json=[],
                    checklist_json=[dict(item) for item in DEFAULT_PRE_INTERVIEW_CHECKLIST],
                    status="planned",
                    outcome="",
                    questions_asked_json=[],
                    reflection_json={},
                )
            )
    db.flush()


def seed_database(db: Session) -> None:
    """Idempotently seed learning content, question bank, and default demo workspace."""
    # 1. Seed default user & two independent learner profiles (Me & My Friend)
    demo_email = "learners@jobready.pro"
    user = db.query(User).filter(User.email == demo_email).first()
    if not user:
        user = User(
            email=demo_email,
            full_name="JobReady Duo Workspace",
            hashed_password=hash_password("JobReady@2026"),
            is_active=True,
        )
        db.add(user)
        db.flush()

        me_profile = LearnerProfile(
            user_id=user.id,
            name="Vignesh (Me)",
            role_label="Me",
            avatar_color="#1D4ED8",
            bio="Preparing for walk-in interviews in Voice Process, Customer Support, and AR Calling.",
            personal_intro="Good morning, I am Vignesh. I completed my postgraduate degree and I am focused on building clear spoken English and strong customer handling skills.",
            education="MCA Graduate",
            hometown="Chennai",
            target_roles=["AR Caller", "Voice Process", "Customer Support"],
            weekly_walkin_slots=2,
            daily_goal_minutes=45,
            streak_days=0,
            last_active_date=None,
        )
        friend_profile = LearnerProfile(
            user_id=user.id,
            name="Santhosh",
            role_label="My Friend",
            avatar_color="#0EA5A4",
            bio="Preparing for Non-Voice, Email & Chat Support, Technical Support, and US Healthcare RCM walk-ins.",
            personal_intro="Good morning, I am Santhosh. I am passionate about resolving customer queries accurately and improving my written and spoken communication.",
            education="MCA Graduate",
            hometown="Madurai",
            target_roles=["Non-Voice Process", "Email & Chat Support", "Technical Support"],
            weekly_walkin_slots=2,
            daily_goal_minutes=45,
            streak_days=0,
            last_active_date=None,
        )
        db.add(me_profile)
        db.add(friend_profile)
        db.flush()

        initialize_profile_defaults(db, me_profile)
        initialize_profile_defaults(db, friend_profile)
    else:
        for prof in db.query(LearnerProfile).filter(LearnerProfile.user_id == user.id).all():
            initialize_profile_defaults(db, prof)

    # Preserve existing records while normalizing legacy friend display names to Santhosh
    for prof in (
        db.query(LearnerProfile)
        .filter(LearnerProfile.role_label == "My Friend")
        .filter(LearnerProfile.name.in_(["Karthik (My Friend)", "Santhosh (My Friend)", "My Friend"]))
        .all()
    ):
        prof.name = "Santhosh"
        if "I am Karthik." in (prof.personal_intro or ""):
            prof.personal_intro = prof.personal_intro.replace("I am Karthik.", "I am Santhosh.")

    # 2. Seed Modules & Lessons if not yet seeded
    if db.query(LearningModule).count() == 0:
        modules_spec = [
            ("think-in-english", "Think in English Training", "communication", "4-level training to stop Tamil translation and think directly in English.", 1),
            ("own-topic-speaking", "Own Topic & Any-Topic Framework", "communication", "Spontaneous 30s/1m/2m speaking library plus the 5-step IMREC framework.", 2),
            ("fluency-confidence", "Fluency & Confidence Builder", "communication", "Daily timed challenges, picture description, storytelling, and shadowing.", 3),
            ("english-grammar", "Structured English Grammar (Tanglish)", "grammar", "21 core grammar topics from parts of speech to conditionals with Tanglish rules.", 4),
            ("sentence-formation-lab", "Sentence Formation Lab", "sentence_lab", "Non-literal Tamil-to-English patterns, rearrangement, error fixing, and expansion.", 5),
            ("listening-pronunciation", "Listening & Pronunciation Studio", "listening", "Workplace, customer service, HR dialogues, confused words, and stress rules.", 6),
            ("walkin-tracks", "Walk-in Role Preparation Tracks", "walkin", "9 complete Non-IT walk-in tracks including AR Caller, Voice, Non-Voice, and Tech Support.", 7),
            ("hr-master", "HR Interview Master", "hr", "20 realistic HR questions with Tanglish structures, evaluation, and blind retry.", 8),
            ("gd-training", "Group Discussion Training", "gd", "10 GD topics and polite discussion phrases for entry, agreement, and conclusion.", 9),
        ]
        mod_map = {}
        for slug, title, cat, desc, idx in modules_spec:
            mod = LearningModule(slug=slug, title=title, category=cat, description=desc, order_index=idx)
            db.add(mod)
            db.flush()
            mod_map[slug] = mod

        # Think in English Lessons & Exercises
        for idx, lvl in enumerate(THINK_IN_ENGLISH_LEVELS, start=1):
            lesson = Lesson(
                module_id=mod_map["think-in-english"].id,
                slug=lvl["slug"],
                title=lvl["title"],
                level=f"level_{lvl['level']}",
                tanglish_explanation=lvl["tanglish_guide"],
                english_rule=lvl["subtitle"],
                content_json=lvl,
                order_index=idx,
            )
            db.add(lesson)
            db.flush()
            for e_idx, ex in enumerate(lvl["exercises"], start=1):
                db.add(
                    Exercise(
                        lesson_id=lesson.id,
                        exercise_type="think_in_english",
                        prompt=ex["situation"],
                        tanglish_hint=ex["tanglish_explanation"],
                        data_json=ex,
                        order_index=e_idx,
                    )
                )

        # Own Topic & Framework Lessons
        db.add(
            Lesson(
                module_id=mod_map["own-topic-speaking"].id,
                slug="imrec-speaking-framework",
                title=SPEAKING_FRAMEWORK["name"],
                level="all",
                tanglish_explanation=SPEAKING_FRAMEWORK["tanglish_overview"],
                english_rule="Introduction -> Main Point -> Reason -> Example -> Conclusion",
                content_json=SPEAKING_FRAMEWORK,
                order_index=1,
            )
        )
        db.add(
            Lesson(
                module_id=mod_map["own-topic-speaking"].id,
                slug="own-topic-library",
                title="Own Topic Spontaneous Library",
                level="all",
                tanglish_explanation="10-second prep, 30s/1m/2m speaking practice across 26+ realistic interview topics.",
                english_rule="Build original answers instead of memorizing scripts.",
                content_json={"topics": OWN_TOPIC_LIBRARY},
                order_index=2,
            )
        )

        # Fluency modes
        for idx, fmode in enumerate(FLUENCY_BUILDER_MODES, start=1):
            db.add(
                Lesson(
                    module_id=mod_map["fluency-confidence"].id,
                    slug=f"fluency-{fmode['id']}",
                    title=fmode["title"],
                    level="all",
                    tanglish_explanation=fmode["tanglish"],
                    english_rule="Consistent timed speaking builds natural pace and confidence.",
                    content_json=fmode,
                    order_index=idx,
                )
            )

        # Grammar topics
        for idx, g in enumerate(GRAMMAR_TOPICS, start=1):
            db.add(
                Lesson(
                    module_id=mod_map["english-grammar"].id,
                    slug=f"grammar-{g['slug']}",
                    title=g["title"],
                    level=g["level"],
                    tanglish_explanation=g["tanglish_explanation"],
                    english_rule=g["english_rule"],
                    content_json={"examples": g["examples"]},
                    order_index=idx,
                )
            )

        # Walk-in Role Tracks
        for idx, track in enumerate(WALKIN_ROLE_TRACKS, start=1):
            db.add(
                Lesson(
                    module_id=mod_map["walkin-tracks"].id,
                    slug=f"track-{track['slug']}",
                    title=track["title"],
                    level=track["category"],
                    tanglish_explanation=track["tanglish_overview"],
                    english_rule=track["overview"],
                    content_json=track,
                    order_index=idx,
                )
            )

        # Sentence Lab, Listening, HR, GD summaries as structured lessons
        db.add(
            Lesson(
                module_id=mod_map["sentence-formation-lab"].id,
                slug="sentence-lab-drills",
                title="Natural Sentence Formation Lab",
                level="all",
                tanglish_explanation="Tamil thought-a word-by-word translate pannaama natural English sentence patterns kathukonga.",
                english_rule="Subject + Verb + Object + Place + Time",
                content_json={"drills": SENTENCE_LAB_DRILLS},
                order_index=1,
            )
        )
        db.add(
            Lesson(
                module_id=mod_map["listening-pronunciation"].id,
                slug="listening-studio-pack",
                title="Workplace & HR Listening Studio",
                level="all",
                tanglish_explanation="Workplace, Customer Care, and HR calls listen panni comprehension questions answer pannunga.",
                english_rule="Active listening captures dates, numbers, and caller intent.",
                content_json={"exercises": LISTENING_EXERCISES},
                order_index=1,
            )
        )
        db.add(
            Lesson(
                module_id=mod_map["hr-master"].id,
                slug="hr-question-bank",
                title="HR Interview 20-Question Mastery",
                level="all",
                tanglish_explanation="HR enna expect panranga nu purinjukittu unga own words-la answer build pannunga.",
                english_rule="Answer with structure, honesty, and concrete examples.",
                content_json={"questions": HR_QUESTION_BANK},
                order_index=1,
            )
        )
        db.add(
            Lesson(
                module_id=mod_map["gd-training"].id,
                slug="gd-mastery",
                title="Group Discussion Topics & Phrases",
                level="all",
                tanglish_explanation="Polite-aa GD start panrathu, support panrathu, disagree panrathu, and conclude panrathu epdi nu practice pannunga.",
                english_rule="Respectful turns, clear points, and balanced summary.",
                content_json={"topics": GD_TOPICS},
                order_index=1,
            )
        )

    # 3. Seed Questions (Grammar + Aptitude + Role Assessments) idempotently
    existing_grammar_topics = {
        row[0]
        for row in db.query(Question.topic).filter(Question.category == "grammar").distinct().all()
    }
    for g in GRAMMAR_TOPICS:
        if g["slug"] not in existing_grammar_topics:
            for q_prompt, options, correct, explanation, tanglish_note in g["questions"]:
                db.add(
                    Question(
                        category="grammar",
                        topic=g["slug"],
                        difficulty=g["level"] if g["level"] in ("easy", "medium", "hard") else ("easy" if g["level"] == "beginner" else "medium"),
                        question_type="mcq",
                        prompt=q_prompt,
                        options_json=options,
                        correct_answer=correct,
                        explanation=explanation,
                        tanglish_note=tanglish_note,
                    )
                )

    if db.query(Question).filter(Question.category.in_(["verbal", "quant", "logical"])).count() == 0:
        for cat, topic, diff, qtype, prompt, options, correct, explanation, tanglish_note in APTITUDE_QUESTIONS:
            db.add(
                Question(
                    category=cat,
                    topic=topic,
                    difficulty=diff,
                    question_type=qtype,
                    prompt=prompt,
                    options_json=options,
                    correct_answer=correct,
                    explanation=explanation,
                    tanglish_note=tanglish_note,
                )
            )

        for track in WALKIN_ROLE_TRACKS:
            for q_prompt, options, correct, explanation in track["assessment"]:
                db.add(
                    Question(
                        category="walkin_role",
                        topic=track["slug"],
                        difficulty="medium",
                        question_type="mcq",
                        prompt=q_prompt,
                        options_json=options,
                        correct_answer=correct,
                        explanation=explanation,
                        tanglish_note=track["tanglish_overview"],
                    )
                )

    db.commit()
