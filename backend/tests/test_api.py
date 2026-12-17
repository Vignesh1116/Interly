import os
import tempfile
import pytest
from fastapi.testclient import TestClient

# Use an isolated temp SQLite database for tests
_tmp_db = tempfile.NamedTemporaryFile(suffix=".db", delete=False)
_tmp_db.close()
os.environ["DATABASE_URL"] = f"sqlite:///{_tmp_db.name}"

from app.main import app  # noqa: E402


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as c:
        yield c
    try:
        os.unlink(_tmp_db.name)
    except OSError:
        pass


def test_health_and_demo_profiles(client: TestClient):
    r = client.get("/api/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"

    login_r = client.post("/api/auth/demo-login")
    assert login_r.status_code == 200
    token = login_r.json()["access_token"]

    me_r = client.get("/api/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert me_r.status_code == 200
    profiles = me_r.json()["profiles"]
    assert len(profiles) == 2
    assert profiles[0]["role_label"] == "Me"
    assert profiles[1]["role_label"] == "My Friend"


def test_register_and_login_flow(client: TestClient):
    reg = client.post(
        "/api/auth/register",
        json={"email": "newlearner@example.com", "full_name": "Arun Kumar", "password": "StrongPassword123"},
    )
    assert reg.status_code == 201
    token = reg.json()["access_token"]

    bad = client.post(
        "/api/auth/login",
        json={"email": "newlearner@example.com", "password": "WrongPassword"},
    )
    assert bad.status_code == 401

    good = client.post(
        "/api/auth/login",
        json={"email": "newlearner@example.com", "password": "StrongPassword123"},
    )
    assert good.status_code == 200
    assert good.json()["access_token"]

    me = client.get("/api/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert len(me.json()["profiles"]) == 2


def test_seeded_curriculum_completeness(client: TestClient):
    token = client.post("/api/auth/demo-login").json()["access_token"]
    ov = client.get("/api/content/overview", headers={"Authorization": f"Bearer {token}"}).json()

    assert len(ov["think_in_english"]) == 4
    assert len(ov["own_topics"]) >= 25
    assert len(ov["grammar_topics"]) >= 25
    assert len(ov["walkin_tracks"]) == 9
    assert len(ov["hr_questions"]) >= 30
    assert len(ov["gd"]["topics"]) == 10
    assert len(ov["seven_day_programme"]) == 7


def test_profile_isolation_and_core_flows(client: TestClient):
    token = client.post("/api/auth/demo-login").json()["access_token"]
    profiles = client.get("/api/profiles", headers={"Authorization": f"Bearer {token}"}).json()
    p1 = profiles[0]["id"]
    p2 = profiles[1]["id"]

    h1 = {"Authorization": f"Bearer {token}", "X-Profile-Id": str(p1)}
    h2 = {"Authorization": f"Bearer {token}", "X-Profile-Id": str(p2)}

    # 1. Speaking evaluation for Profile 1 only
    sp = client.post(
        "/api/speaking/evaluate-and-save",
        headers=h1,
        json={
            "mode": "own_topic",
            "topic_title": "Why is communication important?",
            "prompt": "Speak about communication.",
            "duration_sec": 45,
            "target_duration_sec": 60,
            "transcript": "Myself Vignesh and um I am having good communication skills because it helps customers.",
            "framework_mode": True,
        },
    )
    assert sp.status_code == 200
    ev = sp.json()["evaluation"]
    assert ev["evaluation_source"] == "rule_based"
    assert ev["measured_metrics"]["pause_count"] is None
    assert ev["measured_metrics"]["filler_words_count"] >= 1
    assert len(ev["grammar_issues"]) >= 2

    # Verify Profile 2 speaking history is still empty
    assert len(client.get("/api/speaking/history", headers=h1).json()) == 1
    assert len(client.get("/api/speaking/history", headers=h2).json()) == 0

    # 2. Grammar & Aptitude quiz submission for Profile 1
    qs = client.get("/api/questions?category=grammar&topic=articles&limit=5", headers=h1).json()
    assert len(qs) >= 5
    q_sub = client.post(
        "/api/quizzes/submit",
        headers=h1,
        json={
            "category": "grammar",
            "topic": "articles",
            "difficulty": "beginner",
            "time_taken_sec": 35,
            "answers": [{"question_id": q["id"], "selected_answer": q["options"][0]} for q in qs],
        },
    )
    assert q_sub.status_code == 200
    assert q_sub.json()["total_questions"] == len(qs)

    # 3. Typing & Email evaluation for Profile 1
    tp = client.post(
        "/api/typing/attempts",
        headers=h1,
        json={
            "duration_sec": 60,
            "wpm": 42.5,
            "accuracy_pct": 96.4,
            "chars_typed": 220,
            "errors_count": 8,
            "prompt_title": "Customer Support Resolution",
        },
    )
    assert tp.status_code == 200
    assert tp.json()["wpm"] == 42.5
    assert len(client.get("/api/typing/attempts", headers=h2).json()) == 0

    em = client.post(
        "/api/email/evaluate",
        headers=h1,
        json={
            "scenario_id": "email-job-app",
            "scenario_title": "Job Application Email",
            "subject": "Application for Voice Process Role",
            "body": "Dear Hiring Manager,\n\nPlease find my resume attached for the Voice Process role. Kindly let me know if an interview slot is available.\n\nBest regards,\nVignesh",
            "keywords": ["resume", "attached", "interview"],
        },
    )
    assert em.status_code == 200
    assert em.json()["evaluation"]["overall_score"] >= 70

    # 4. Mock interview flow for Profile 1
    start = client.post("/api/mock-interviews/start", headers=h1, json={"track": "hr"}).json()
    sid = start["session_id"]
    assert start["status"] == "in_progress"
    assert start["current_question"]["text"]

    step_res = None
    for _ in range(10):
        step_res = client.post(
            f"/api/mock-interviews/{sid}/answer",
            headers=h1,
            json={
                "user_answer": "I completed my degree recently and I am confident in handling customer calls calmly and clearly.",
                "duration_sec": 30,
            },
        ).json()
        if step_res["status"] == "completed":
            break
    assert step_res is not None
    assert step_res["status"] == "completed"
    assert step_res["final_summary"]["average_score"] > 0

    # 5. 7-day programme & Walk-in planner isolation
    day_up = client.put(
        "/api/seven-day/1",
        headers=h1,
        json={"completed_tasks": ["d1-t1", "d1-t2"], "assessment_score": 88, "revision_notes": "Practice 'I am from'"},
    )
    assert day_up.status_code == 200
    assert day_up.json()["status"] == "in_progress"
    p2_days = client.get("/api/seven-day", headers=h2).json()
    assert p2_days[0]["completed_tasks"] == []

    walkins_p1 = client.get("/api/walkins", headers=h1).json()
    assert len(walkins_p1) == 2
    client.put(
        f"/api/walkins/{walkins_p1[0]['id']}",
        headers=h1,
        json={"company_name": "Omega Healthcare", "job_role": "AR Caller", "status": "preparing"},
    )
    walkins_p2 = client.get("/api/walkins", headers=h2).json()
    assert walkins_p2[0]["company_name"] == ""

    # 6. Dashboard analytics isolation
    dash1 = client.get("/api/analytics/dashboard", headers=h1).json()
    dash2 = client.get("/api/analytics/dashboard", headers=h2).json()
    assert dash1["speaking_sessions_count"] == 1
    assert dash1["mock_interviews_completed"] == 1
    assert dash1["latest_typing_wpm"] == 42.5
    assert dash2["speaking_sessions_count"] == 0
    assert dash2["mock_interviews_completed"] == 0
    assert dash2["latest_typing_wpm"] is None


def test_upgrade_modules_and_adaptive_isolation(client: TestClient):
    token = client.post("/api/auth/demo-login").json()["access_token"]
    profiles = client.get("/api/profiles", headers={"Authorization": f"Bearer {token}"}).json()
    p1 = profiles[0]["id"]
    p2 = profiles[1]["id"]
    h1 = {"Authorization": f"Bearer {token}", "X-Profile-Id": str(p1)}
    h2 = {"Authorization": f"Bearer {token}", "X-Profile-Id": str(p2)}

    # 1. Personal Grammar Mistake Analyzer + repeat detection + isolation
    a1 = client.post(
        "/api/mistakes/analyze",
        headers=h1,
        json={"text": "Myself Vignesh. I didn't went to college and we discussed about the informations."},
    )
    assert a1.status_code == 200
    body1 = a1.json()
    assert body1["mistake_count"] >= 3
    first_m = body1["mistakes_found"][0]
    assert len(first_m["three_natural_examples"]) == 3
    assert first_m["similar_exercise"]["prompt"]
    assert first_m["tanglish_explanation"]

    # Repeat the exact same mistake for p1 -> occurrence_count increments
    client.post(
        "/api/mistakes/analyze",
        headers=h1,
        json={"text": "Myself Vignesh from Chennai."},
    )
    hist1 = client.get("/api/mistakes/history", headers=h1).json()
    hist2 = client.get("/api/mistakes/history", headers=h2).json()
    assert any(m["occurrence_count"] >= 2 for m in hist1)
    assert len(hist2) == 0  # Isolated from p2!

    rev = client.get("/api/mistakes/revision-quiz", headers=h1).json()
    assert len(rev["mistake_drills"]) >= 1

    # Mark first mistake mastered
    m_id = hist1[0]["id"]
    assert client.post(f"/api/mistakes/{m_id}/master", headers=h1).status_code == 200

    # 2. Speak Without Fear (Unexpected Question Trainer)
    uq_start = client.post("/api/unexpected/start", headers=h1, json={"difficulty": 2}).json()
    assert uq_start["question"]["text"]
    assert len(uq_start["structure_guide"]) == 5

    uq_resp = client.post(
        f"/api/unexpected/{uq_start['session_id']}/respond",
        headers=h1,
        json={
            "answer": "I believe communication attitude is more important because customers notice politeness first. For example, a calm agent solves complaints quickly. Overall, attitude drives trust.",
            "duration_sec": 35,
            "is_followup": False,
        },
    )
    assert uq_resp.status_code == 200
    assert uq_resp.json()["followup_question"]
    assert uq_resp.json()["dreec_coverage"]["direct_answer"] is True

    # 3. Real Conversation Simulator (7 personas)
    personas = client.get("/api/conversations/personas", headers=h1).json()
    assert len(personas) == 7
    c_start = client.post("/api/conversations/start", headers=h1, json={"persona": "customer"}).json()
    assert c_start["opening_message"]
    c_turn = client.post(
        f"/api/conversations/{c_start['session_id']}/turn",
        headers=h1,
        json={"message": "I apologize for the inconvenience with your delivery. Could you please share your order ID so I can check right away?"},
    )
    assert c_turn.status_code == 200
    assert c_turn.json()["partner_reply"]

    # 4. Adaptive Engine & 11 measurable metrics
    ad1 = client.get("/api/adaptive/summary", headers=h1).json()
    ad2 = client.get("/api/adaptive/summary", headers=h2).json()
    assert "measurable_metrics" in ad1
    assert len(ad1["measurable_metrics"]) == 11
    assert ad1["next_recommendation"]["route"]
    assert ad2["measurable_metrics"]["repeated_mistakes_count"] == 0
