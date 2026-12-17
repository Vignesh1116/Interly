"""Natural Multi-Turn Real Conversation Simulator Engine (Module 8)."""
from typing import Any, Dict, List


CONVERSATION_PERSONAS: Dict[str, Dict[str, Any]] = {
    "hr": {
        "title": "HR Screening Conversation",
        "partner_name": "Divya (HR Recruiter)",
        "tanglish_context": "HR Divya kooda natural-aa pesunga. Fixed options kedayathu — unga real answer-ku etha maathiri Divya next reply pannuvanga.",
        "opening": "Hello! Thanks for coming in today. Before we start the formal round, tell me briefly what kind of role you are hoping to build your career in and why.",
        "followups": [
            {
                "trigger_any": ["mca", "degree", "bcom", "bsc", "college", "graduated"],
                "reply": "That's helpful to know about your education. What made you decide to apply for a communication-oriented Non-IT role now instead of waiting for a coding role?",
            },
            {
                "trigger_any": ["voice", "call", "customer", "support", "ar", "bpo", "non-voice"],
                "reply": "Got it. In that role, you often have to follow strict quality guidelines and shift timings. How do you plan to stay consistent during busy weeks?",
            },
            {
                "trigger_any": ["learn", "grow", "career", "skill", "improve"],
                "reply": "I appreciate that mindset. Suppose after joining, your trainer gives you tough feedback about your call speed or grammar — how would you react?",
            },
        ],
        "default_followups": [
            "Interesting — could you give me one real example from your college or daily life that shows this?",
            "What if you get assigned to a night or rotational shift in your first month? How will you manage?",
            "Thanks for sharing. Do you have one thoughtful question about our training or team culture?",
        ],
    },
    "interviewer": {
        "title": "Panel Interviewer Discussion",
        "partner_name": "Rajesh (Operations Interviewer)",
        "tanglish_context": "Operations panel interviewer Rajesh kitta unga thinking clarity & problem-solving kaatunga.",
        "opening": "Welcome. Let us skip memorized scripts — tell me about a recent day when something did not go as planned, and how you handled it.",
        "followups": [
            {
                "trigger_any": ["traffic", "late", "bus", "exam", "project", "problem", "sick"],
                "reply": "Good example. Looking back, what is one thing you would do differently if that exact situation happened again at work?",
            },
            {
                "trigger_any": ["calm", "plan", "spoke", "helped", "solved", "checked"],
                "reply": "Staying calm matters a lot here. Now imagine an unexpected question: if two urgent tasks arrive at the exact same minute, how do you decide which comes first?",
            },
        ],
        "default_followups": [
            "Why do you think clear explanation matters more than knowing fancy English words in interviews?",
            "Suppose you do not understand a question from a client on a live call — what exact sentence will you say?",
            "Thank you. Wrap up in two sentences why our team can rely on you.",
        ],
    },
    "manager": {
        "title": "Reporting Manager 1-on-1",
        "partner_name": "Suresh (Floor Manager)",
        "tanglish_context": "Office join aanathuku apram Manager kooda work update, delay, or mistake pathi pesura realistic conversation.",
        "opening": "Hi, thanks for stepping by my desk. I noticed yesterday's pending ticket queue had four items carried over to today. Walk me through what happened.",
        "followups": [
            {
                "trigger_any": ["sorry", "apologize", "delay", "busy", "system", "slow", "forgot"],
                "reply": "I appreciate the honesty. What I need to know is: how early did you flag the delay, and what is your plan to clear those four items before lunch?",
            },
            {
                "trigger_any": ["prioritize", "lunch", "hour", "team", "check", "update"],
                "reply": "That sounds practical. If one of those four customers replies sounding angry about waiting, will you escalate or handle it first?",
            },
        ],
        "default_followups": [
            "When you are stuck on a task, at what point should you ask a senior for help instead of waiting silently?",
            "Good. Send me a quick summary once those tickets are closed. Anything else you need from my side?",
        ],
    },
    "colleague": {
        "title": "Teammate Handover Conversation",
        "partner_name": "Ananya (Shift Colleague)",
        "tanglish_context": "Shift mudiyumbothu unga teammate Ananya kitta work handover & clarification pesunga.",
        "opening": "Hey! My shift starts in five minutes. Can you quickly brief me on what is pending from the afternoon batch so I don't miss anything?",
        "followups": [
            {
                "trigger_any": ["ticket", "claim", "customer", "email", "call", "pending", "follow"],
                "reply": "Got it, thanks! For the urgent case you mentioned, did the customer already share their verification ID or do I need to ask for it again?",
            },
            {
                "trigger_any": ["yes", "no", "verified", "attached", "id", "check"],
                "reply": "Perfect, that saves me a lot of time. By the way, is the billing portal running smoothly today or throwing errors?",
            },
        ],
        "default_followups": [
            "Thanks for the clear handover! Let's sync again tomorrow morning if needed.",
        ],
    },
    "customer": {
        "title": "Live Upset Customer Call",
        "partner_name": "Mr. Prakash (Customer)",
        "tanglish_context": "Upset customer Prakash kitta calm-aa, empathy-oda pesi solution kodunga.",
        "opening": "Listen, I paid for express delivery three days ago and the tracking page hasn't moved since yesterday morning! Why am I paying extra for this?",
        "followups": [
            {
                "trigger_any": ["understand", "apologize", "sorry", "inconvenience", "frustrat"],
                "reply": "Okay, I appreciate you apologizing, but I need this package before tomorrow evening for a family function. What can you actually do right now?",
            },
            {
                "trigger_any": ["order", "number", "id", "check", "verify", "phone"],
                "reply": "My order ID is ORD-5519. Please check it fast and tell me honestly if it will arrive tomorrow.",
            },
        ],
        "default_followups": [
            "Alright, if you escalate this and refund the express fee, when will I get a confirmation message?",
            "Okay, thank you for explaining clearly and taking ownership. I'll wait for the SMS.",
        ],
    },
    "team_leader": {
        "title": "Team Leader Quality Coaching",
        "partner_name": "Meera (Team Leader)",
        "tanglish_context": "Team Leader Meera unga call quality & communication polish panna kooda pesuranga.",
        "opening": "Hi! In your last practice call, your tone was very polite, which is great. However, I noticed a 6-second silent pause while checking the details. How would you handle that differently next time?",
        "followups": [
            {
                "trigger_any": ["hold", "permission", "moment", "check", "inform", "dead air"],
                "reply": "Exactly right — asking permission avoids awkward dead air. What exact sentence would you say to the customer before putting them on hold?",
            },
        ],
        "default_followups": [
            "Nice phrasing! Also, when a customer speaks very fast, how do you slow the pace politely without sounding rude?",
            "Great awareness. Keep practicing that bridge phrase in your next mock session.",
        ],
    },
    "recruiter": {
        "title": "Walk-in Recruiter Phone Screen",
        "partner_name": "Karthik S (Talent Recruiter)",
        "tanglish_context": "Walk-in invitation phone call-la recruiter ketkum rapid questions-ku sharp-aa answer pannunga.",
        "opening": "Hi, I am calling from Zenith Operations regarding your job application. Are you available for a quick 2-minute screening right now?",
        "followups": [
            {
                "trigger_any": ["yes", "sure", "available", "good time", "speak"],
                "reply": "Great. In 30 seconds, tell me your highest qualification, current location, and why you are interested in a Voice or Non-Voice walk-in this week.",
            },
            {
                "trigger_any": ["chennai", "madurai", "mca", "degree", "voice", "non-voice", "ar", "support"],
                "reply": "Sounds good. What is your notice period or availability to join, and are you comfortable attending an in-person round at 10 AM this Friday?",
            },
        ],
        "default_followups": [
            "Perfect. Could you confirm your full email address and tell me if you have any questions before I send the walk-in pass?",
        ],
    },
}


def generate_natural_partner_reply(persona_key: str, user_message: str, turn_index: int) -> Dict[str, Any]:
    """Generate a natural, context-aware partner reply based on what the learner actually wrote."""
    persona = CONVERSATION_PERSONAS.get(persona_key, CONVERSATION_PERSONAS["hr"])
    lower = user_message.lower()
    word_count = len(user_message.split())

    # If learner answered too briefly, nudge naturally just like a real person would
    if word_count < 7:
        return {
            "reply": "That was a bit brief — could you explain a little more clearly in 2 or 3 sentences so I understand your full thought?",
            "is_complete": False,
        }

    # Check contextual keyword triggers matching the current turn
    for idx, fu in enumerate(persona.get("followups", [])):
        if idx >= turn_index and any(k in lower for k in fu["trigger_any"]):
            return {"reply": fu["reply"], "is_complete": False}

    defaults = persona.get("default_followups", [])
    if turn_index < len(defaults):
        is_last = turn_index == len(defaults) - 1 and turn_index >= 2
        return {"reply": defaults[turn_index], "is_complete": is_last}

    return {
        "reply": "Thank you for that clear response. We have covered all key points for this conversation — review your turn-by-turn grammar and natural upgrades below!",
        "is_complete": True,
    }
