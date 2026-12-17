import re
from typing import Any, Dict, List, Optional, Tuple


FILLER_PATTERNS = [
    r"\bum+\b",
    r"\buh+\b",
    r"\ber+\b",
    r"\bah+\b",
    r"\byou know\b",
    r"\bi mean\b",
    r"\bkind of\b",
    r"\bsort of\b",
    r"\bbasically\b",
    r"\bactually\b",
    r"\bliterally\b",
]

# Common grammar & Tamil-to-English interference rules:
# (regex_pattern, issue_title, explanation_english, tanglish_tip, suggestion_fn_or_str)
GRAMMAR_RULES: List[Tuple[str, str, str, str, str]] = [
    (
        r"\bmyself\s+[A-Z]?[a-z]+\b",
        "Avoid starting an introduction with 'Myself'",
        "Use 'My name is ...' or 'I am ...' instead of 'Myself ...'.",
        "'Myself Vignesh' nu solla koodathu. 'I am Vignesh' allathu 'My name is Vignesh' nu sollunga.",
        "Replace 'Myself <Name>' with 'I am <Name>' or 'My name is <Name>'.",
    ),
    (
        r"\b(i\s+am\s+belong|i\s+belongs|he\s+belong|she\s+belong)\b",
        "Incorrect form of 'belong'",
        "'Belong' is not used in continuous tense with 'am/is/are'. Use 'I belong to...' or 'I am from...'.",
        "'I am belong to' wrong. 'I am from Chennai' allathu 'I belong to Chennai' nu sollunga.",
        "Use 'I am from ...' or 'I belong to ...'.",
    ),
    (
        r"\bi\s+am\s+having\s+(?:\w+\s+){0,3}(degree|experience|knowledge|skills|interest|two|one|three|four|brother|sister|doubt|problem|question)\b",
        "Stative verb 'have' in continuous form",
        "For possession, qualifications, or skills, use 'I have ...' instead of 'I am having ...'.",
        "Skill, degree, family pathi sollumbothu 'I am having' vendaam; 'I have' nu sollunga.",
        "Replace 'I am having' with 'I have'.",
    ),
    (
        r"\bi\s+am\s+agree\b",
        "Incorrect 'am' before 'agree'",
        "'Agree' is a main verb, not an adjective. Say 'I agree' instead of 'I am agree'.",
        "'I am agree' thappu. 'I agree' allathu 'I completely agree' nu sollunga.",
        "Replace 'I am agree' with 'I agree'.",
    ),
    (
        r"\b(didn't|did\s+not)\s+(went|came|knew|did|saw|took|gave|made|told|said|got|had|ate|wrote|spoke)\b",
        "Past tense used after 'didn't'",
        "Always use the base (V1) form of the verb after 'did not / didn't' (e.g., 'didn't go', not 'didn't went').",
        "'Didn't' vanthale verb base form-la than varanum: 'didn't go', 'didn't come', 'didn't know'.",
        "Change the verb after 'didn't' to its base form (V1).",
    ),
    (
        r"\b(discuss|explain|describe|emphasize)\s+about\b",
        "Unnecessary 'about' after transitive verb",
        "Verbs like 'discuss', 'explain', and 'describe' do not need 'about'.",
        "'Discuss about' vendaam, direct-aa 'discuss the issue' allathu 'explain the topic' nu sollunga.",
        "Remove 'about' after discuss/explain/describe.",
    ),
    (
        r"\b(return|revert|reply|repeat)\s+back\b",
        "Redundant word 'back' / 'again'",
        "'Return', 'revert', and 'reply' already carry the meaning of 'back'.",
        "'Revert back' / 'return back' nu sollathinga. 'Reply' allathu 'get back to you' podhum.",
        "Remove 'back' (or use 'get back to you').",
    ),
    (
        r"\bmore\s+(better|easier|faster|stronger|clearer|simpler|harder)\b",
        "Double comparative",
        "Do not use 'more' before '-er' comparative adjectives like 'better' or 'easier'.",
        "'More better' double comparative error. Simple-aa 'better' allathu 'much better' sollunga.",
        "Remove 'more' before the comparative adjective.",
    ),
    (
        r"\bone\s+of\s+(my|the|our|your|his|her)\s+(friend|reason|strength|weakness|goal|hobby|skill|achievement|challenge)\b",
        "Singular noun after 'one of the/my'",
        "After 'one of the' or 'one of my', always use a plural noun (e.g., 'one of my strengths').",
        "'One of my strength' illa — 'one of my strengths' nu plural-aa sollunga.",
        "Use the plural noun after 'one of my/the'.",
    ),
    (
        r"\b(he|she|it)\s+don't\b",
        "Subject-verb agreement with 'don't'",
        "Use 'doesn't' (does not) with singular third-person subjects: he, she, it.",
        "He/She/It kooda 'don't' illa, 'doesn't' varanum.",
        "Replace 'don't' with 'doesn't'.",
    ),
    (
        r"\b(informations|feedbacks|equipments|knowledges|advices)\b",
        "Uncountable noun made plural",
        "Nouns like 'information', 'feedback', 'equipment', 'knowledge', and 'advice' are uncountable and stay singular.",
        "'Informations / feedbacks' nu 's' add panna koodathu. Singular-aa 'information / feedback' nu use pannunga.",
        "Remove the trailing 's' from the uncountable noun.",
    ),
    (
        r"\bpassed\s+out\b",
        "'Passed out' vs 'Graduated'",
        "In international business English, 'passed out' means fainted. Use 'graduated' or 'completed my degree'.",
        "Interview-la 'I passed out in 2024' nu solla vendaam; 'I graduated in 2024' nu sollunga.",
        "Replace 'passed out' with 'graduated' or 'completed my degree'.",
    ),
    (
        r"\bgood\s+name\b",
        "Literal translation 'good name'",
        "'What is your good name?' is a literal translation. Use 'May I know your name?' instead.",
        "'Your good name' literal translation. Polite-aa 'May I know your name?' nu kelunga.",
        "Use 'May I know your name?' instead of 'good name'.",
    ),
    (
        r"\b(i|we|they|you)\s+is\b",
        "Subject-verb agreement error",
        "Use 'am' with 'I' and 'are' with 'we/you/they'.",
        "I kooda 'am', we/you/they kooda 'are' use pannunga.",
        "Fix 'is' to 'am' or 'are' to match the subject.",
    ),
    (
        r"\b(he|she|it)\s+are\b",
        "Subject-verb agreement error",
        "Use 'is' (or 'was') with singular subjects like he, she, it.",
        "He/She/It singular-ku 'is' use pannunga, 'are' vendaam.",
        "Replace 'are' with 'is'.",
    ),
    (
        r"(?:^|\s)i(?:\s|$|[',.])",
        "Capitalize pronoun 'I'",
        "The pronoun 'I' is always capitalized in English writing.",
        "Writing-la 'i' eppovume capital 'I'-aa ezhuthanum.",
        "Capitalize 'i' to 'I'.",
    ),
]


def _normalize_whitespace(text: str) -> str:
    return re.sub(r"\s+", " ", (text or "").strip())


def _split_sentences(text: str) -> List[str]:
    parts = [s.strip() for s in re.split(r"[.!?]+", text) if s.strip()]
    return parts


def detect_grammar_issues(text: str) -> List[Dict[str, str]]:
    issues: List[Dict[str, str]] = []
    seen_titles = set()
    for pattern, title, explanation, tanglish_tip, suggestion in GRAMMAR_RULES:
        flags = 0 if "Capitalize" in title else re.IGNORECASE
        match = re.search(pattern, text, flags)
        if match and title not in seen_titles:
            seen_titles.add(title)
            issues.append(
                {
                    "title": title,
                    "matched_text": match.group(0).strip(),
                    "explanation": explanation,
                    "tanglish_tip": tanglish_tip,
                    "suggestion": suggestion,
                }
            )
    return issues


def detect_filler_words(text: str) -> Tuple[int, Dict[str, int]]:
    counts: Dict[str, int] = {}
    total = 0
    lowered = text.lower()
    for pat in FILLER_PATTERNS:
        matches = re.findall(pat, lowered)
        if matches:
            label = matches[0].strip()
            counts[label] = counts.get(label, 0) + len(matches)
            total += len(matches)
    return total, counts


def build_natural_rewrite(text: str, issues: List[Dict[str, str]]) -> str:
    """Apply clean, safe transformations to show a natural upgraded version."""
    improved = _normalize_whitespace(text)
    if not improved:
        return ""

    replacements = [
        (r"\bmyself\s+([A-Za-z]+)", r"My name is \1"),
        (r"\bi\s+am\s+belong\s+to\b", "I am from"),
        (r"\bi\s+belongs\s+to\b", "I belong to"),
        (r"\bi\s+am\s+having\b", "I have"),
        (r"\bi\s+am\s+agree\b", "I agree"),
        (r"\bpassed\s+out\b", "graduated"),
        (r"\b(discuss|explain|describe)\s+about\b", r"\1"),
        (r"\b(return|revert|reply)\s+back\b", r"\1"),
        (r"\bmore\s+better\b", "much better"),
        (r"\bmore\s+easier\b", "much easier"),
        (r"\bgood\s+name\b", "name"),
        (r"\bdidn't\s+went\b", "didn't go"),
        (r"\bdidn't\s+came\b", "didn't come"),
        (r"\bdidn't\s+knew\b", "didn't know"),
        (r"\b(he|she|it)\s+don't\b", r"\1 doesn't"),
        (r"\binformations\b", "information"),
        (r"\bfeedbacks\b", "feedback"),
        (r"\bequipments\b", "equipment"),
        (r"\bknowledges\b", "knowledge"),
        (r"\badvices\b", "advice"),
    ]
    for pat, repl in replacements:
        improved = re.sub(pat, repl, improved, flags=re.IGNORECASE)

    # Capitalize standalone 'i' and sentence starts
    improved = re.sub(r"\bi\b", "I", improved)
    improved = re.sub(r"(^|[.!?]\s+)([a-z])", lambda m: m.group(1) + m.group(2).upper(), improved)
    if improved and improved[-1] not in ".!?":
        improved += "."

    # Remove filler words in the polished suggestion
    for pat in [r"\b(um+|uh+|er+|ah+)\b,?\s*", r"\byou know,?\s*"]:
        improved = re.sub(pat, "", improved, flags=re.IGNORECASE)
    improved = _normalize_whitespace(improved)
    return improved


def analyze_framework_coverage(text: str) -> Dict[str, Any]:
    lowered = text.lower()
    has_intro = len(_split_sentences(text)) >= 1 and len(text.split()) >= 5
    has_main_point = len(text.split()) >= 15
    has_reason = any(
        k in lowered
        for k in ["because", "since", "reason", "due to", "as it", "helps", "important"]
    )
    has_example = any(
        k in lowered
        for k in ["for example", "for instance", "such as", "like ", "experience", "once ", "in my college", "in my daily"]
    )
    has_conclusion = any(
        k in lowered
        for k in ["conclude", "conclusion", "finally", "overall", "in summary", "therefore", "that is why", "to sum up"]
    )
    parts = {
        "introduction": has_intro,
        "main_point": has_main_point,
        "reason": has_reason,
        "example": has_example,
        "conclusion": has_conclusion,
    }
    covered = sum(1 for v in parts.values() if v)
    return {"parts": parts, "covered_count": covered, "total_parts": 5}


STOPWORDS = {
    "the", "and", "that", "this", "with", "for", "from", "have", "are", "was", "were",
    "you", "your", "they", "their", "but", "not", "can", "will", "would", "about", "into",
    "very", "just", "also", "then", "than", "when", "what", "which", "who", "how", "why",
    "there", "here", "been", "being", "some", "more", "most", "much", "many",
}


def detect_repeated_words(words: List[str]) -> Dict[str, int]:
    counts: Dict[str, int] = {}
    for w in words:
        lw = w.lower()
        if len(lw) >= 4 and lw not in STOPWORDS:
            counts[lw] = counts.get(lw, 0) + 1
    return {k: v for k, v in sorted(counts.items(), key=lambda x: x[1], reverse=True) if v >= 3}


def evaluate_speaking_or_text(
    text: str,
    duration_sec: int = 0,
    target_duration_sec: int = 60,
    pause_count: Optional[int] = None,
    has_audio: bool = False,
    expected_keywords: Optional[List[str]] = None,
    framework_mode: bool = False,
) -> Dict[str, Any]:
    cleaned = _normalize_whitespace(text)
    words = re.findall(r"[A-Za-z0-9']+", cleaned)
    word_count = len(words)
    sentences = _split_sentences(cleaned)
    sentence_count = max(1, len(sentences)) if word_count > 0 else 0

    unique_words = {w.lower() for w in words if len(w) > 2}
    vocab_variety = round((len(unique_words) / word_count) * 100, 1) if word_count > 0 else 0.0

    filler_count, filler_breakdown = detect_filler_words(cleaned)
    grammar_issues = detect_grammar_issues(cleaned)
    repeated_words = detect_repeated_words(words)

    fw_check = analyze_framework_coverage(cleaned)
    completeness_parts = [
        word_count >= 18,
        sentence_count >= 2,
        fw_check["parts"]["reason"] or fw_check["parts"]["example"],
        fw_check["parts"]["conclusion"] or sentence_count >= 4,
    ]
    explanation_completeness_pct = round((sum(1 for p in completeness_parts if p) / 4.0) * 100.0, 1) if word_count > 0 else 0.0

    wpm = 0.0
    if duration_sec > 0 and word_count > 0:
        wpm = round((word_count / duration_sec) * 60.0, 1)

    # Heuristic component scores (0-100) clearly labeled as rule-based estimates
    grammar_score = max(35.0, 95.0 - len(grammar_issues) * 12.0) if word_count > 0 else 0.0

    if word_count == 0:
        clarity_score = 0.0
        sentence_formation_score = 0.0
        vocabulary_score = 0.0
        structure_score = 0.0
    else:
        avg_words_per_sentence = word_count / max(1, sentence_count)
        # Ideal spoken sentence length ~ 8 to 20 words
        if 7 <= avg_words_per_sentence <= 22:
            sentence_formation_score = 86.0
        elif avg_words_per_sentence < 7:
            sentence_formation_score = 68.0
        else:
            sentence_formation_score = 72.0
        sentence_formation_score = max(40.0, sentence_formation_score - len(grammar_issues) * 6.0)

        vocabulary_score = min(95.0, max(45.0, 45.0 + vocab_variety * 0.7))
        clarity_score = max(40.0, 88.0 - filler_count * 5.0 - (6.0 if word_count < 15 else 0.0))

        framework = analyze_framework_coverage(cleaned)
        structure_score = round((framework["covered_count"] / 5.0) * 100.0, 1)
        if not framework_mode:
            structure_score = max(structure_score, min(90.0, 50.0 + sentence_count * 10.0))

    relevance_score = 80.0 if word_count >= 12 else (55.0 if word_count > 0 else 0.0)
    if expected_keywords and word_count > 0:
        lowered = cleaned.lower()
        hits = sum(1 for kw in expected_keywords if kw.lower() in lowered)
        ratio = hits / max(1, len(expected_keywords))
        relevance_score = round(min(98.0, 52.0 + ratio * 46.0), 1)

    overall_score = round(
        (grammar_score * 0.25)
        + (sentence_formation_score * 0.2)
        + (vocabulary_score * 0.15)
        + (clarity_score * 0.2)
        + (structure_score * 0.2),
        1,
    ) if word_count > 0 else 0.0

    suggestions: List[str] = []
    tanglish_tips: List[str] = []

    if word_count == 0:
        suggestions.append("Provide a spoken transcript or type your response so we can analyze sentence formation and grammar.")
        tanglish_tips.append("Speech recognition browser-la work aagalana, unga answer-a type panni check pannunga.")
    else:
        if word_count < 20:
            suggestions.append("Expand your answer to at least 3–4 complete sentences by adding a reason ('because...') and a quick example.")
            tanglish_tips.append("Answer romba short-aa irukku. Oru reason ('because...') and oru example add panni pesunga.")
        if duration_sec > 0 and target_duration_sec > 0 and duration_sec < target_duration_sec * 0.6:
            suggestions.append(f"Try to sustain your speaking closer to the {target_duration_sec}s goal without stopping early.")
            tanglish_tips.append("Stop pannama continue panna try pannunga; oru point mudinja udane 'For example...' nu start pannunga.")
        if filler_count > 2:
            suggestions.append("Pause silently for 1 second instead of using filler words like 'um', 'uh', or 'actually'.")
            tanglish_tips.append("'Um, uh, actually' nu solrathuku badhila 1 second silent pause edunga — adhu confident-aa theriyum.")
        if repeated_words:
            top_rep = ", ".join(f"'{k}' ({v}x)" for k, v in list(repeated_words.items())[:3])
            suggestions.append(f"Avoid repeating the same words too often ({top_rep}); swap in synonyms or pronouns.")
            tanglish_tips.append(f"Orey word thirumba thirumba varuthu ({top_rep}) — adha maathi vera simple words use pannunga.")
        if explanation_completeness_pct < 75 and word_count >= 8:
            suggestions.append("Complete your explanation by adding a clear reason ('because...'), an example, and a short closing line.")
            tanglish_tips.append("Explanation pathiyila niruthama, 'Because...', 'For example...', 'To conclude...' nu complete pannunga.")
        if wpm > 0 and wpm < 90:
            suggestions.append("Your speaking pace is slow (~{:.0f} WPM). Aim for a steady 110–140 WPM with shorter phrases.".format(wpm))
        elif wpm > 165:
            suggestions.append("Your pace is quite fast (~{:.0f} WPM). Slow down slightly so interviewers catch every word clearly.".format(wpm))
        for issue in grammar_issues[:3]:
            suggestions.append(f"{issue['title']}: {issue['suggestion']}")
            tanglish_tips.append(issue["tanglish_tip"])
        if framework_mode:
            fw = analyze_framework_coverage(cleaned)
            missing = [k.replace("_", " ") for k, v in fw["parts"].items() if not v]
            if missing:
                suggestions.append(f"Framework check: try adding {', '.join(missing)} to make your talk complete.")

        if not suggestions:
            suggestions.append("Strong clarity and sentence flow. Try a 1-tier harder topic or retry without looking at prompts.")
            tanglish_tips.append("Super flow! Ippo notes paarkama innoru murai spontaneous-aa try pannunga.")

    improved_version = build_natural_rewrite(cleaned, grammar_issues)

    # Note clearly what is measured vs estimated
    measured_metrics = {
        "word_count": word_count,
        "sentence_count": sentence_count,
        "duration_sec": duration_sec,
        "wpm": wpm if (duration_sec > 0 and word_count > 0) else None,
        "filler_words_count": filler_count,
        "filler_words_breakdown": filler_breakdown,
        "repeated_words": repeated_words,
        "explanation_completeness_pct": explanation_completeness_pct,
        "pause_count": pause_count,  # None if not measured from audio/speech gaps
        "audio_recorded": has_audio,
    }

    return {
        "evaluation_source": "rule_based",
        "evaluation_note": (
            "Evaluated using deterministic linguistic rules and browser-captured speech timing/transcripts. "
            "Pronunciation accuracy is not scored because no phonetic pronunciation engine is attached."
        ),
        "measured_metrics": measured_metrics,
        "scores": {
            "relevance": relevance_score,
            "grammar": round(grammar_score, 1),
            "sentence_formation": round(sentence_formation_score, 1),
            "vocabulary": round(vocabulary_score, 1),
            "clarity": round(clarity_score, 1),
            "structure": round(structure_score, 1),
            "overall": overall_score,
        },
        "vocabulary_variety_pct": vocab_variety,
        "grammar_issues": grammar_issues,
        "framework_coverage": analyze_framework_coverage(cleaned) if word_count > 0 else None,
        "suggestions": suggestions,
        "tanglish_tips": tanglish_tips,
        "improved_version": improved_version,
    }


def evaluate_email(subject: str, body: str, scenario_keywords: Optional[List[str]] = None) -> Dict[str, Any]:
    subj = _normalize_whitespace(subject)
    txt = (body or "").strip()
    lowered = txt.lower()

    has_subject = len(subj) >= 5
    has_greeting = any(g in lowered[:80] for g in ["dear ", "hello ", "hi ", "respected "])
    has_closing = any(c in lowered[-160:] for c in ["regards", "sincerely", "thank you", "thanks", "yours truly"])
    has_polite_cta = any(p in lowered for p in ["please", "kindly", "let me know", "look forward", "appreciate", "apologize", "sorry"])

    grammar_issues = detect_grammar_issues(txt)
    words = re.findall(r"[A-Za-z0-9']+", txt)
    word_count = len(words)

    structure_score = 25.0 * sum([has_subject, has_greeting, has_closing, len(words) >= 25])
    tone_score = 55.0 + (20.0 if has_greeting else 0.0) + (15.0 if has_polite_cta else 0.0) + (10.0 if has_closing else 0.0)
    if any(rude in lowered for rude in ["urgent!!!", "asap!!!", "give me", "you must", "why didn't you"]):
        tone_score -= 20.0
    tone_score = max(30.0, min(98.0, tone_score))

    grammar_score = max(35.0, 95.0 - len(grammar_issues) * 12.0) if word_count > 0 else 0.0
    clarity_score = 85.0 if 35 <= word_count <= 220 else (65.0 if word_count >= 15 else 40.0)
    if scenario_keywords and word_count > 0:
        hits = sum(1 for kw in scenario_keywords if kw.lower() in (subj.lower() + " " + lowered))
        clarity_score = min(96.0, clarity_score * 0.65 + (hits / max(1, len(scenario_keywords))) * 35.0)

    overall = round((tone_score + clarity_score + grammar_score + structure_score) / 4.0, 1)

    tips: List[str] = []
    if not has_subject:
        tips.append("Add a clear, specific subject line (5+ characters).")
    if not has_greeting:
        tips.append("Start with a professional greeting such as 'Dear Hiring Manager,' or 'Dear [Name],'.")
    if not has_polite_cta:
        tips.append("Use polite workplace phrases like 'Please let me know...' or 'I would appreciate...'.")
    if not has_closing:
        tips.append("End with a professional sign-off such as 'Best regards,' or 'Sincerely,' followed by your name.")
    if word_count < 25:
        tips.append("Add a bit more context so the recipient knows the purpose and next step clearly.")
    for issue in grammar_issues[:3]:
        tips.append(f"{issue['title']}: {issue['suggestion']}")

    return {
        "evaluation_source": "rule_based",
        "tone_score": round(tone_score, 1),
        "clarity_score": round(clarity_score, 1),
        "grammar_score": round(grammar_score, 1),
        "structure_score": round(structure_score, 1),
        "overall_score": overall,
        "checks": {
            "has_subject": has_subject,
            "has_greeting": has_greeting,
            "has_polite_language": has_polite_cta,
            "has_closing": has_closing,
            "word_count": word_count,
        },
        "grammar_issues": grammar_issues,
        "tips": tips if tips else ["Well-structured, polite, and clear workplace email!"],
        "improved_body": build_natural_rewrite(txt, grammar_issues),
    }
