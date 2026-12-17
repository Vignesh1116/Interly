"""Adaptive Learning Engine & Measurable Communication Telemetry (Modules 10, 11, 12)."""
from typing import Any, Dict, List
from sqlalchemy.orm import Session

from app.models.models import (
    EmailAttempt,
    GrammarMistakeRecord,
    InterviewAnswer,
    InterviewSession,
    LearnerProfile,
    ProgressRecord,
    QuizAttempt,
    SpeakingAttempt,
)
from app.seed.grammar_data import GRAMMAR_TOPICS

FOUNDATION_SLUGS = [
    "parts-of-speech",
    "subject-verb-object",
    "sentence-structure",
    "is-am-are",
    "was-were",
    "has-have-had",
    "do-does-did",
    "all-tenses",
]


def compute_adaptive_profile(db: Session, profile: LearnerProfile) -> Dict[str, Any]:
    """Compute real 11 measurable skills, adaptive level, Tanglish scaffolding mode, and next recommended focus."""
    quizzes = db.query(QuizAttempt).filter(QuizAttempt.profile_id == profile.id).all()
    speeches = db.query(SpeakingAttempt).filter(SpeakingAttempt.profile_id == profile.id).all()
    interviews = db.query(InterviewSession).filter(InterviewSession.profile_id == profile.id, InterviewSession.status == "completed").all()
    interview_answers = db.query(InterviewAnswer).filter(InterviewAnswer.profile_id == profile.id).all()
    emails = db.query(EmailAttempt).filter(EmailAttempt.profile_id == profile.id).all()
    progress = db.query(ProgressRecord).filter(ProgressRecord.profile_id == profile.id).all()
    mistakes = (
        db.query(GrammarMistakeRecord)
        .filter(GrammarMistakeRecord.profile_id == profile.id)
        .order_by(GrammarMistakeRecord.occurrence_count.desc(), GrammarMistakeRecord.last_seen_at.desc())
        .all()
    )

    grammar_quizzes = [q for q in quizzes if q.category == "grammar"]
    tense_quizzes = [q for q in grammar_quizzes if q.topic in ("all-tenses", "do-does-did", "was-were", "has-have-had", "is-am-are")]
    listening_quizzes = [q for q in quizzes if q.category == "listening"]

    # 11 Measurable Metrics (null if not yet practiced — never fabricated!)
    grammar_accuracy = round(sum(q.accuracy_pct for q in grammar_quizzes) / len(grammar_quizzes), 1) if grammar_quizzes else None
    tense_accuracy = round(sum(q.accuracy_pct for q in tense_quizzes) / len(tense_quizzes), 1) if tense_quizzes else None

    sentence_scores = [
        s.feedback_json.get("scores", {}).get("sentence_formation")
        for s in speeches
        if isinstance(s.feedback_json, dict) and s.feedback_json.get("scores", {}).get("sentence_formation") is not None
    ]
    sentence_formation_accuracy = round(sum(sentence_scores) / len(sentence_scores), 1) if sentence_scores else None

    vocab_scores = [
        s.feedback_json.get("scores", {}).get("vocabulary")
        for s in speeches
        if isinstance(s.feedback_json, dict) and s.feedback_json.get("scores", {}).get("vocabulary") is not None
    ]
    vocabulary_usage = round(sum(vocab_scores) / len(vocab_scores), 1) if vocab_scores else None

    writing_quality = round(sum(e.overall_score for e in emails) / len(emails), 1) if emails else None
    speaking_minutes = round(sum(s.duration_sec for s in speeches) / 60.0, 1)
    topic_completion_count = sum(1 for p in progress if p.status == "completed")

    listening_comprehension = (
        round(sum(q.accuracy_pct for q in listening_quizzes) / len(listening_quizzes), 1)
        if listening_quizzes
        else None
    )

    active_mistakes = [m for m in mistakes if not m.mastered]
    repeated_mistakes = [m for m in active_mistakes if m.occurrence_count >= 2]
    repeated_mistakes_count = len(repeated_mistakes)

    interview_answer_quality = (
        round(sum(i.score for i in interviews) / len(interviews), 1)
        if interviews
        else (
            round(
                sum((a.relevance_score + a.grammar_score + a.clarity_score + a.structure_score) / 4.0 for a in interview_answers)
                / len(interview_answers),
                1,
            )
            if interview_answers
            else None
        )
    )

    indep_speeches = [s for s in speeches if s.mode in ("own_topic", "unexpected_trainer", "think_english", "framework", "conversation")]
    independent_response_ability = (
        round(sum(s.overall_score for s in indep_speeches) / len(indep_speeches), 1)
        if indep_speeches
        else None
    )

    # Foundation Mastery Check (for Module 1 gate)
    foundation_passed = []
    foundation_pending = []
    prog_by_lesson = {p.lesson_slug: p for p in progress}
    for slug in FOUNDATION_SLUGS:
        rec = prog_by_lesson.get(f"grammar-{slug}")
        if rec and rec.status == "completed" and (rec.score is None or rec.score >= 70.0):
            foundation_passed.append(slug)
        else:
            foundation_pending.append(slug)

    # Mastered concepts vs needs repetition
    mastered_concepts = [
        p.lesson_slug.replace("grammar-", "").replace("track-", "")
        for p in progress
        if p.status == "completed" and (p.score is None or p.score >= 80.0)
    ]
    needs_repetition = [
        {"slug": p.lesson_slug, "score": p.score}
        for p in progress
        if p.score is not None and p.score < 70.0
    ]

    # Adaptive Competence Level & Personalized Teaching Style (Module 12)
    available_scores = [
        v
        for v in [
            grammar_accuracy,
            sentence_formation_accuracy,
            tense_accuracy,
            independent_response_ability,
            interview_answer_quality,
        ]
        if v is not None
    ]
    avg_competence = round(sum(available_scores) / len(available_scores), 1) if available_scores else 0.0

    if avg_competence >= 82 and len(available_scores) >= 3:
        difficulty_tier = "advanced"
        teaching_style = "english_primary"
        teaching_style_note = "Your foundation is strong — coaching uses clear natural English with Tanglish only for subtle traps."
    elif avg_competence >= 62 and len(available_scores) >= 2:
        difficulty_tier = "intermediate"
        teaching_style = "balanced_tanglish_english"
        teaching_style_note = "Balanced mode — concepts are explained in English with practical Tanglish checks."
    else:
        difficulty_tier = "beginner"
        teaching_style = "tanglish_guided"
        teaching_style_note = "Guided Tanglish mode — explanations use simple Tanglish + step-by-step sentence patterns until accuracy builds."

    # Weakest Skills Identification & Next Recommended Action
    skill_pairs = [
        ("Grammar Accuracy", grammar_accuracy, "/grammar", "Practice foundational grammar rules & quizzes"),
        ("Tense Accuracy", tense_accuracy, "/grammar", "Revise Tenses & Do/Does/Did patterns"),
        ("Sentence Formation", sentence_formation_accuracy, "/sentence-lab", "Build sentences in Sentence Formation Master"),
        ("Independent Speaking", independent_response_ability, "/speak-without-fear", "Practice answering unexpected questions without memorizing"),
        ("Vocabulary Usage", vocabulary_usage, "/listening", "Learn contextual workplace & everyday vocabulary"),
        ("Writing Quality", writing_quality, "/typing-email", "Practice clear workplace emails"),
        ("Interview Quality", interview_answer_quality, "/hr-master", "Rehearse HR & role patterns in your own words"),
    ]
    measured_skills = [s for s in skill_pairs if s[1] is not None]
    unpracticed_skills = [s for s in skill_pairs if s[1] is None]
    weakest_skills = [
        {"skill": s[0], "score": s[1], "route": s[2], "action": s[3]}
        for s in sorted(measured_skills, key=lambda x: x[1])[:3]
    ]

    # Pick top recommendation
    if repeated_mistakes:
        top_m = repeated_mistakes[0]
        next_recommendation = {
            "title": f"Fix Repeated Mistake: {top_m.exact_mistake}",
            "reason": f"Flagged {top_m.occurrence_count} times across your practice. Eliminate this pattern next.",
            "tanglish_reason": top_m.tanglish_explanation,
            "route": "/mistake-analyzer",
            "cta": "Open Mistake Notebook & Drill",
        }
    elif weakest_skills and weakest_skills[0]["score"] < 75:
        w = weakest_skills[0]
        next_recommendation = {
            "title": f"Strengthen {w['skill']} ({w['score']}%)",
            "reason": w["action"],
            "tanglish_reason": "Unga weakest area-va step-by-step improve panna next indha module practice pannunga.",
            "route": w["route"],
            "cta": f"Practice {w['skill']}",
        }
    elif foundation_pending:
        next_slug = foundation_pending[0]
        topic_obj = next((t for t in GRAMMAR_TOPICS if t["slug"] == next_slug), None)
        next_title = topic_obj["title"] if topic_obj else next_slug
        next_recommendation = {
            "title": f"Master Foundation: {next_title}",
            "reason": "Complete core foundation checks before advancing to complex grammar.",
            "tanglish_reason": "Basic foundation strong aana than advanced sentences automatic-aa varum.",
            "route": "/grammar",
            "cta": "Open Grammar Foundation",
        }
    elif unpracticed_skills:
        u = unpracticed_skills[0]
        next_recommendation = {
            "title": f"Assess {u['skill']}",
            "reason": u["action"],
            "tanglish_reason": "Indha skill innum measure pannala — oru chinna practice mudicha unga real level theriyum.",
            "route": u["route"],
            "cta": f"Start {u['skill']}",
        }
    else:
        next_recommendation = {
            "title": "Challenge: Real Conversation Simulator",
            "reason": "Your core metrics are solid. Practice unscripted multi-turn workplace conversations.",
            "tanglish_reason": "Ippo real HR / Manager / Customer conversations-la spontaneous-aa pesi paarunga!",
            "route": "/conversation-simulator",
            "cta": "Launch Conversation Simulator",
        }

    return {
        "difficulty_tier": difficulty_tier,
        "teaching_style": teaching_style,
        "teaching_style_note": teaching_style_note,
        "avg_competence": avg_competence,
        "foundation_ready": len(foundation_pending) == 0 or len(foundation_passed) >= 4,
        "foundation_passed_count": len(foundation_passed),
        "foundation_total_count": len(FOUNDATION_SLUGS),
        "foundation_pending": foundation_pending,
        "measurable_metrics": {
            "grammar_accuracy": grammar_accuracy,
            "sentence_formation_accuracy": sentence_formation_accuracy,
            "tense_accuracy": tense_accuracy,
            "vocabulary_usage": vocabulary_usage,
            "writing_quality": writing_quality,
            "speaking_duration_min": speaking_minutes,
            "topic_completion_count": topic_completion_count,
            "listening_comprehension": listening_comprehension,
            "repeated_mistakes_count": repeated_mistakes_count,
            "interview_answer_quality": interview_answer_quality,
            "independent_response_ability": independent_response_ability,
        },
        "weakest_skills": weakest_skills,
        "mastered_concepts": mastered_concepts,
        "needs_repetition": needs_repetition,
        "active_mistakes_count": len(active_mistakes),
        "repeated_mistakes": [
            {
                "id": m.id,
                "category": m.mistake_category,
                "exact_mistake": m.exact_mistake,
                "occurrence_count": m.occurrence_count,
                "tanglish_explanation": m.tanglish_explanation,
            }
            for m in repeated_mistakes[:5]
        ],
        "next_recommendation": next_recommendation,
    }
