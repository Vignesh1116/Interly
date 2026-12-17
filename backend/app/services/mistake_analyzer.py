"""Personal Grammar Mistake Analyzer & Mistake Notebook Engine (Module 2)."""
import re
from datetime import datetime, timezone
from typing import Any, Dict, List, Optional
from sqlalchemy.orm import Session

from app.models.models import GrammarMistakeRecord
from app.services.evaluator import build_natural_rewrite


# Rich pedagogical catalog for every rule:
# rule_key, category, pattern, exact_mistake, why_wrong, grammar_rule, tanglish, examples(3), similar_exercise
RICH_MISTAKE_CATALOG: List[Dict[str, Any]] = [
    {
        "rule_key": "unnatural_myself_intro",
        "category": "unnatural_expression",
        "pattern": r"\bmyself\s+[A-Za-z]+\b",
        "exact_mistake": "Starting self-introduction with 'Myself <Name>'",
        "why_wrong": "'Myself' is a reflexive pronoun (used as an object/emphasis like 'I did it myself'), never as the subject of a sentence.",
        "grammar_rule": "Use subject pronoun + verb: 'I am <Name>' or 'My name is <Name>'.",
        "tanglish": "'Myself Vignesh' nu interview-la start panna koodathu. 'I am Vignesh' allathu 'My name is Vignesh' nu sollunga.",
        "examples": [
            "Good morning, my name is Vignesh and I am from Chennai.",
            "Hello, I am Karthik, a recent MCA graduate.",
            "Hi, I am Priya, calling from customer support.",
        ],
        "exercise": {
            "prompt": "Choose the natural self-introduction opening:",
            "options": ["Myself Arjun from Salem.", "I am Arjun, and I am from Salem.", "Myself is Arjun.", "Me Arjun from Salem."],
            "correct_answer": "I am Arjun, and I am from Salem.",
        },
        "replace_pat": (r"\bmyself\s+([A-Za-z]+)", r"My name is \1"),
    },
    {
        "rule_key": "unnatural_belong_continuous",
        "category": "unnatural_expression",
        "pattern": r"\b(i\s+am\s+belong|i\s+belongs|he\s+belong|she\s+belong)\b",
        "exact_mistake": "Using 'am belong' or wrong verb form with 'belong'",
        "why_wrong": "'Belong' is a stative verb and cannot take 'am/is/are + base verb' in active present simple.",
        "grammar_rule": "Say 'I am from <Place>' or 'I belong to <Place/Family>'.",
        "tanglish": "'I am belong to' nu rendu verb serthu poda koodathu. 'I am from Chennai' simple & natural.",
        "examples": [
            "I am from Madurai, a city known for its culture.",
            "I belong to a supportive family of four.",
            "She is from Coimbatore and graduated last year.",
        ],
        "exercise": {
            "prompt": "Fix: 'I am belong to Trichy.'",
            "options": ["I belong to Trichy.", "I belonging to Trichy.", "I am belongs to Trichy.", "I was belong to Trichy."],
            "correct_answer": "I belong to Trichy.",
        },
        "replace_pat": (r"\bi\s+am\s+belong\s+to\b", "I am from"),
    },
    {
        "rule_key": "tense_didnt_past_verb",
        "category": "tense",
        "pattern": r"\b(didn't|did\s+not)\s+(went|came|knew|did|saw|took|gave|made|told|said|got|had|ate|wrote|spoke|attended|completed)\b",
        "exact_mistake": "Using past tense verb after 'didn't / did not'",
        "why_wrong": "The auxiliary 'did' already carries the past tense marker, so the main verb must remain in base V1 form.",
        "grammar_rule": "Negative Past Simple = Subject + did not (didn't) + Base Verb (V1).",
        "tanglish": "'Didn't' vanthale pakkathula verb V1 (base form) than varanum: 'didn't go', 'didn't know', 'didn't attend'.",
        "examples": [
            "I didn't know about the timing change until this morning.",
            "She didn't go to the venue because it was rescheduled.",
            "We didn't receive the confirmation email yesterday.",
        ],
        "exercise": {
            "prompt": "Complete: 'He didn't ____ the client's question clearly.'",
            "options": ["understood", "understands", "understand", "understanding"],
            "correct_answer": "understand",
        },
        "replace_pat": (r"\b(didn't|did\s+not)\s+went\b", "didn't go"),
    },
    {
        "rule_key": "tense_since_continuous",
        "category": "tense",
        "pattern": r"\b(am|is|are)\s+[a-z]+ing\b.*\b(since|for)\s+\d+\s+(year|years|month|months|day|days|week|weeks)\b",
        "exact_mistake": "Using Present Continuous ('am working') instead of Present Perfect Continuous with 'since/for'",
        "why_wrong": "Actions that started in the past and continue up to now require 'have/has been + V-ing', not 'am/is/are + V-ing'. Also use 'for' for durations and 'since' for start points.",
        "grammar_rule": "Duration from past to present = Subject + have/has been + V-ing + for <duration> / since <start point>.",
        "tanglish": "2 years-aa oru vela seiyuringana 'I am working since 2 years' thappu! 'I have been working for 2 years' nu sollunga.",
        "examples": [
            "I have been practicing spoken English for two months.",
            "She has been working in customer support since January.",
            "We have been preparing for walk-in interviews for three weeks.",
        ],
        "exercise": {
            "prompt": "Choose the correct sentence:",
            "options": [
                "I am living here since 3 years.",
                "I have been living here for 3 years.",
                "I living here for 3 years.",
                "I have living here since 3 years.",
            ],
            "correct_answer": "I have been living here for 3 years.",
        },
        "replace_pat": None,
    },
    {
        "rule_key": "tense_past_time_present_perfect",
        "category": "tense",
        "pattern": r"\b(have|has)\s+(completed|graduated|finished|attended|went|came)\b.*\b(in\s+20\d\d|yesterday|last\s+(year|month|week))\b",
        "exact_mistake": "Using Present Perfect ('have completed') with a finished past time ('in 2024', 'yesterday')",
        "why_wrong": "When a specific finished time in the past is stated, English requires Simple Past (V2), not Present Perfect.",
        "grammar_rule": "Finished past time marker (yesterday, last year, in 2024) -> Simple Past (Subject + V2).",
        "tanglish": "'In 2024', 'yesterday', 'last month' nu exact past time sonna 'have completed' vendaam — direct-aa 'completed' podunga.",
        "examples": [
            "I completed my MCA in 2025.",
            "I attended a walk-in interview yesterday.",
            "She graduated from college last year.",
        ],
        "exercise": {
            "prompt": "Fix: 'I have joined the training course last month.'",
            "options": ["I joined the training course last month.", "I am joining last month.", "I have join last month.", "I had joining last month."],
            "correct_answer": "I joined the training course last month.",
        },
        "replace_pat": None,
    },
    {
        "rule_key": "helping_verb_stative_have",
        "category": "helping_verb",
        "pattern": r"\bi\s+am\s+having\s+(?:\w+\s+){0,3}(degree|experience|knowledge|skills|interest|two|one|three|four|brother|sister|doubt|problem|question|confidence)\b",
        "exact_mistake": "Using 'am having' for possession, qualifications, or skills",
        "why_wrong": "When 'have' means possess, hold a qualification, or experience a state, it is stative and must not take '-ing'.",
        "grammar_rule": "Possession / Qualifications = Subject + have/has + Noun (never 'am/is/are having').",
        "tanglish": "Degree, skill, family, doubt irukku nu sollumbothu 'I am having' vendaam; 'I have' nu sollunga.",
        "examples": [
            "I have a degree in Computer Applications.",
            "I have strong listening and communication skills.",
            "I have a quick question about the shift schedule.",
        ],
        "exercise": {
            "prompt": "Pick the correct sentence:",
            "options": ["I am having good typing speed.", "I have good typing speed.", "I having good typing speed.", "I am have good typing speed."],
            "correct_answer": "I have good typing speed.",
        },
        "replace_pat": (r"\bi\s+am\s+having\b", "I have"),
    },
    {
        "rule_key": "helping_verb_am_agree",
        "category": "helping_verb",
        "pattern": r"\bi\s+am\s+agree\b",
        "exact_mistake": "Adding 'am' before the main verb 'agree'",
        "why_wrong": "'Agree' is already a verb, not an adjective, so adding 'am' creates an invalid double-verb structure.",
        "grammar_rule": "Use 'I agree' (present simple) or 'I completely agree' — no 'am'.",
        "tanglish": "'Agree' oru verb, adjective illa. So 'I am agree' thappu — 'I agree' nu direct-aa sollunga.",
        "examples": [
            "I agree with your point about active listening.",
            "I completely agree that clarity prevents errors.",
            "Do you agree with this solution?",
        ],
        "exercise": {
            "prompt": "Correct the sentence: 'I am agree with the team leader.'",
            "options": ["I agree with the team leader.", "I am agreeing with team leader.", "I is agree with the team leader.", "I agreed to am."],
            "correct_answer": "I agree with the team leader.",
        },
        "replace_pat": (r"\bi\s+am\s+agree\b", "I agree"),
    },
    {
        "rule_key": "helping_verb_you_was",
        "category": "helping_verb",
        "pattern": r"\byou\s+was\b",
        "exact_mistake": "Using 'was' with 'you'",
        "why_wrong": "In English grammar, 'you' always takes 'were' in the past tense, even when talking to one person.",
        "grammar_rule": "Always pair 'you' with 'are' (present) and 'were' (past).",
        "tanglish": "Oru person kitta pesinalum 'You was' nu solla koodathu — eppovum 'You were' than!",
        "examples": [
            "You were very polite on that call.",
            "Where were you yesterday morning?",
            "You were right about checking the claim ID first.",
        ],
        "exercise": {
            "prompt": "Fill in: '____ you nervous during your first interview?'",
            "options": ["Was", "Were", "Is", "Did"],
            "correct_answer": "Were",
        },
        "replace_pat": (r"\byou\s+was\b", "you were"),
    },
    {
        "rule_key": "helping_verb_modal_to",
        "category": "helping_verb",
        "pattern": r"\b(can|could|should|must|will|would|may|might)\s+to\s+[a-z]+\b",
        "exact_mistake": "Placing 'to' after a modal verb",
        "why_wrong": "Modal auxiliaries (can, could, should, must, would, will) take a bare base verb directly without 'to'.",
        "grammar_rule": "Modal + Base Verb (V1) — never 'can to speak' or 'must to go'.",
        "tanglish": "Can, could, should, must pakkathula 'to' podaathinga! 'I can speak' (NOT 'I can to speak').",
        "examples": [
            "I can speak clearly under pressure.",
            "You should review your mistakes every evening.",
            "Could you repeat that last number, please?",
        ],
        "exercise": {
            "prompt": "Choose the accurate sentence:",
            "options": ["She can to handle calls well.", "She can handle calls well.", "She cans handle calls well.", "She can handling calls well."],
            "correct_answer": "She can handle calls well.",
        },
        "replace_pat": (r"\b(can|could|should|must|will|would|may|might)\s+to\s+([a-z]+)\b", r"\1 \2"),
    },
    {
        "rule_key": "sva_he_she_dont",
        "category": "subject_verb_agreement",
        "pattern": r"\b(he|she|it)\s+don't\b",
        "exact_mistake": "Using 'don't' with singular third-person subject (he/she/it)",
        "why_wrong": "Third-person singular subjects require 'does not / doesn't' in present simple negatives.",
        "grammar_rule": "He / She / It / Singular Noun -> doesn't + V1.",
        "tanglish": "He/She/It singular-ku 'don't' varathu, 'doesn't' than varanum.",
        "examples": [
            "He doesn't have prior BPO experience yet.",
            "She doesn't get confused during busy shifts.",
            "It doesn't take long to verify the address.",
        ],
        "exercise": {
            "prompt": "Fix: 'She don't like speaking fast.'",
            "options": ["She doesn't like speaking fast.", "She didn't likes speaking fast.", "She isn't like speaking fast.", "She don't likes speaking fast."],
            "correct_answer": "She doesn't like speaking fast.",
        },
        "replace_pat": (r"\b(he|she|it)\s+don't\b", r"\1 doesn't"),
    },
    {
        "rule_key": "sva_one_of_singular",
        "category": "subject_verb_agreement",
        "pattern": r"\bone\s+of\s+(my|the|our|your|his|her)\s+(friend|reason|strength|weakness|goal|hobby|skill|achievement|challenge|colleague|student)\b",
        "exact_mistake": "Using a singular noun after 'one of my/the'",
        "why_wrong": "When picking one item out of a group ('one of...'), the group noun must be plural.",
        "grammar_rule": "'One of + the/my + Plural Noun + Singular Verb' (e.g., 'One of my strengths is...').",
        "tanglish": "'One of my strength' illa — pala strengths-la onnu nu artham, so 'one of my strengths' plural noun podunga!",
        "examples": [
            "One of my strengths is staying calm under pressure.",
            "One of my friends works in a US Healthcare team.",
            "One of the main reasons is clear communication.",
        ],
        "exercise": {
            "prompt": "Complete: 'One of my ____ is active listening.'",
            "options": ["strength", "strengths", "strengthen", "strong"],
            "correct_answer": "strengths",
        },
        "replace_pat": None,
    },
    {
        "rule_key": "sva_subject_be_mismatch",
        "category": "subject_verb_agreement",
        "pattern": r"\b((i|we|they|you)\s+is|(he|she|it)\s+are)\b",
        "exact_mistake": "Subject and 'be' verb mismatch ('I/we/they is' or 'he/she are')",
        "why_wrong": "'Is' is strictly for third-person singular; 'am' goes with 'I', and 'are' goes with 'we/you/they'.",
        "grammar_rule": "I + am | He/She/It + is | We/You/They + are.",
        "tanglish": "I -> am, He/She/It -> is, We/You/They -> are. Idha mix pannaathinga.",
        "examples": [
            "We are ready for the next round.",
            "She is confident in her answers.",
            "I am working on my sentence flow.",
        ],
        "exercise": {
            "prompt": "Choose the right match: 'They ____ waiting outside the interview room.'",
            "options": ["is", "am", "are", "was"],
            "correct_answer": "are",
        },
        "replace_pat": None,
    },
    {
        "rule_key": "article_a_vowel_sound",
        "category": "article",
        "pattern": r"\ba\s+(hour|honest|email|interview|ar\s+caller|mca|mba|umbrella|opportunity)\b",
        "exact_mistake": "Using 'a' instead of 'an' before a vowel sound",
        "why_wrong": "Words beginning with a vowel sound (including silent-h words like 'hour/honest' or acronyms like 'AR/MCA') take 'an'.",
        "grammar_rule": "Use 'an' before any word or acronym starting with a vowel SOUND (/a, e, i, o, u/).",
        "tanglish": "Spelling paakathinga, SOUND paarunga! 'Hour' ('ow'), 'MCA' ('em'), 'AR' ('ay') ellam vowel sound — so 'an' varanum.",
        "examples": [
            "I waited for an hour before the HR round.",
            "She is an MCA graduate aiming for an AR Caller role.",
            "Thank you for giving me an opportunity today.",
        ],
        "exercise": {
            "prompt": "Fill in: 'He sent ____ email to confirm ____ interview slot.'",
            "options": ["a / a", "an / an", "an / a", "a / an"],
            "correct_answer": "an / an",
        },
        "replace_pat": (r"\ba\s+(hour|honest|email|interview|opportunity|umbrella)\b", r"an \1"),
    },
    {
        "rule_key": "preposition_discuss_about",
        "category": "preposition",
        "pattern": r"\b(discuss|explain|describe|emphasize)\s+about\b",
        "exact_mistake": "Adding unnecessary 'about' after discuss/explain/describe",
        "why_wrong": "Transitive verbs like 'discuss', 'explain', and 'describe' take their direct object without 'about'.",
        "grammar_rule": "Say 'discuss the topic' / 'explain the issue' (NOT 'discuss about').",
        "tanglish": "'Discuss about', 'explain about' nu 'about' podathinga — direct-aa object sollunga ('discuss the issue').",
        "examples": [
            "Let us discuss the claim status clearly.",
            "Could you explain the billing process once more?",
            "She described her daily routine in simple English.",
        ],
        "exercise": {
            "prompt": "Which sentence is correct?",
            "options": [
                "We discussed about the interview feedback.",
                "We discussed the interview feedback.",
                "We discussed on the interview feedback.",
                "We discussed for the interview feedback.",
            ],
            "correct_answer": "We discussed the interview feedback.",
        },
        "replace_pat": (r"\b(discuss|explain|describe|emphasize)\s+about\b", r"\1"),
    },
    {
        "rule_key": "preposition_time_in_on_at",
        "category": "preposition",
        "pattern": r"\b(in\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday)|on\s+20\d\d|at\s+(january|february|march|april|may|june|july|august|september|october|november|december))\b",
        "exact_mistake": "Incorrect time preposition (in/on/at)",
        "why_wrong": "Days/dates take 'on', months/years take 'in', and exact clock times take 'at'.",
        "grammar_rule": "AT + clock time (at 10 AM) | ON + day/date (on Monday) | IN + month/year (in 2025).",
        "tanglish": "Day vantha ON (on Monday), Year/Month vantha IN (in 2025), Exact Time vantha AT (at 10 AM).",
        "examples": [
            "My walk-in interview is on Friday at 10:00 AM.",
            "I completed my graduation in 2025.",
            "She joined the customer support team in March.",
        ],
        "exercise": {
            "prompt": "Fill in: 'The drive is ____ Wednesday ____ 9:30 AM.'",
            "options": ["in / on", "on / at", "at / in", "on / in"],
            "correct_answer": "on / at",
        },
        "replace_pat": None,
    },
    {
        "rule_key": "word_order_indirect_question",
        "category": "word_order",
        "pattern": r"\b(tell\s+me|know|ask|explain)\s+(where|what|when|why|how)\s+(is|are|was|were)\s+the\b",
        "exact_mistake": "Putting 'is/are' before the subject inside an indirect question",
        "why_wrong": "After phrases like 'Could you tell me...' or 'I don't know...', the embedded clause uses normal statement order (Subject + Verb).",
        "grammar_rule": "Indirect Question = Polite opener + WH-word + Subject + Verb ('Could you tell me where the office is?').",
        "tanglish": "'Tell me where is the office' illa — 'Tell me where the office is' (subject munnaadi, 'is' kadaisila!).",
        "examples": [
            "Could you tell me where the HR room is?",
            "I wasn't sure what the shift timing was.",
            "Do you know when the next batch starts?",
        ],
        "exercise": {
            "prompt": "Choose the grammatically clean question:",
            "options": [
                "Could you tell me where is the venue?",
                "Could you tell me where the venue is?",
                "Could you tell me where venue is?",
                "Tell me is where the venue?",
            ],
            "correct_answer": "Could you tell me where the venue is?",
        },
        "replace_pat": None,
    },
    {
        "rule_key": "vocabulary_uncountable_plurals",
        "category": "vocabulary",
        "pattern": r"\b(informations|feedbacks|equipments|knowledges|advices)\b",
        "exact_mistake": "Adding plural '-s' to uncountable English nouns",
        "why_wrong": "Nouns such as 'information', 'feedback', 'equipment', 'knowledge', and 'advice' are uncountable and never take '-s'.",
        "grammar_rule": "Keep uncountable nouns singular; use 'some information' or 'a piece of advice' when counting.",
        "tanglish": "Information, feedback, advice, knowledge kooda 's' serkka koodathu!",
        "examples": [
            "Thank you for sharing helpful feedback.",
            "I need some information about the claim deadline.",
            "My mentor gave me a valuable piece of advice.",
        ],
        "exercise": {
            "prompt": "Pick the correct sentence:",
            "options": [
                "She gave me good advices.",
                "She gave me good advice.",
                "She gave me many advices.",
                "She gave me an advice.",
            ],
            "correct_answer": "She gave me good advice.",
        },
        "replace_pat": (r"\b(information|feedback|equipment|knowledge|advice)s\b", r"\1"),
    },
    {
        "rule_key": "vocabulary_passed_out",
        "category": "vocabulary",
        "pattern": r"\bpassed\s+out\b",
        "exact_mistake": "Using 'passed out' to mean 'graduated'",
        "why_wrong": "In international English (especially US/UK client calls & interviews), 'passed out' means fainted or lost consciousness.",
        "grammar_rule": "Use 'graduated' or 'completed my degree' when talking about finishing college.",
        "tanglish": "International interviews-la 'I passed out in 2024' nu sollaathinga (fainted nu artham!). 'I graduated in 2024' nu sollunga.",
        "examples": [
            "I graduated with an MCA degree in 2025.",
            "I completed my bachelor's degree from Madras University.",
            "Most students from my batch graduated on time.",
        ],
        "exercise": {
            "prompt": "Best way to tell a US interviewer when you finished college:",
            "options": ["I passed out in 2025.", "I graduated in 2025.", "I passed off in 2025.", "I out-passed in 2025."],
            "correct_answer": "I graduated in 2025.",
        },
        "replace_pat": (r"\bpassed\s+out\b", "graduated"),
    },
    {
        "rule_key": "unnatural_redundant_back",
        "category": "unnatural_expression",
        "pattern": r"\b(return|revert|reply|repeat)\s+(back|again)\b",
        "exact_mistake": "Redundant 'back/again' after return, revert, reply, or repeat",
        "why_wrong": "The verbs 'return', 'revert', 'reply', and 'repeat' already contain the meaning of back/again.",
        "grammar_rule": "Use 'reply to me', 'get back to you', or 'repeat that' — drop the extra 'back/again'.",
        "tanglish": "'Revert back', 'repeat again' nu solla vendaam — 'reply' allathu 'could you repeat that?' podhum.",
        "examples": [
            "Please reply to this email by 5 PM.",
            "I will check the ticket and get back to you shortly.",
            "Could you please repeat that claim number?",
        ],
        "exercise": {
            "prompt": "Choose the cleanest professional phrasing:",
            "options": ["Please revert back soon.", "Please get back to me soon.", "Please reply back soon.", "Please return back soon."],
            "correct_answer": "Please get back to me soon.",
        },
        "replace_pat": (r"\b(return|revert|reply|repeat)\s+(back|again)\b", r"\1"),
    },
]


def _detect_incomplete_or_missing_verb(text: str) -> Optional[Dict[str, Any]]:
    """Detect obvious incomplete clauses starting with subordinating conjunctions or missing verbs."""
    sentences = [s.strip() for s in re.split(r"[.!?]+", text) if s.strip()]
    for sent in sentences:
        words = re.findall(r"[A-Za-z']+", sent)
        if not words:
            continue
        first = words[0].lower()
        # Fragment starting with 'because' / 'although' without comma + second clause
        if first in ("because", "although", "since", "unless") and "," not in sent and len(words) < 10:
            return {
                "rule_key": "incomplete_dependent_clause",
                "category": "incomplete_sentence",
                "original_sentence": sent,
                "corrected_sentence": f"This happens {sent[0].lower() + sent[1:]}" if first == "because" else f"{sent}, I stayed calm.",
                "exact_mistake": f"Dependent clause starting with '{words[0]}' without a main clause",
                "why_wrong": f"A sentence starting with '{words[0]}' is incomplete on its own unless attached to a complete main idea.",
                "grammar_rule": "Complete Sentence = Main Idea + 'because/although' + Supporting Clause.",
                "tanglish_explanation": f"'{words[0]}' nu thaniya oru sentence start panni mudikka koodathu — mudhal main sentence sollittu '{words[0]}' link pannunga.",
                "three_natural_examples": [
                    "I want this role because I enjoy helping customers.",
                    "Although I am a fresher, I learn new tools quickly.",
                    "I practiced daily since I wanted clear fluency.",
                ],
                "similar_exercise": {
                    "prompt": "Which sentence is complete?",
                    "options": [
                        "Because I like communication.",
                        "I applied for this role because I enjoy communicating with people.",
                        "Although I practiced every morning.",
                        "When the customer called yesterday.",
                    ],
                    "correct_answer": "I applied for this role because I enjoy communicating with people.",
                },
            }
        # Missing 'am/is/are' in 'I ready / He good / She confident'
        m_missing_be = re.match(r"^(i|he|she|we|they|you)\s+(ready|confident|happy|comfortable|nervous|late|sorry|sure|good|interested)\b", sent, re.IGNORECASE)
        if m_missing_be:
            subj = m_missing_be.group(1)
            adj = m_missing_be.group(2)
            be_verb = "am" if subj.lower() == "i" else ("is" if subj.lower() in ("he", "she") else "are")
            fixed = re.sub(rf"^{subj}\s+", f"{subj} {be_verb} ", sent, count=1, flags=re.IGNORECASE)
            return {
                "rule_key": "incomplete_missing_be_verb",
                "category": "incomplete_sentence",
                "original_sentence": sent,
                "corrected_sentence": fixed,
                "exact_mistake": f"Missing helping verb ('{be_verb}') between '{subj}' and '{adj}'",
                "why_wrong": "Unlike Tamil ('Naan ready'), English requires a 'be' verb (am/is/are) before adjectives.",
                "grammar_rule": "Subject + am/is/are + Adjective (e.g., 'I am ready', 'She is confident').",
                "tanglish_explanation": f"Tamil-la 'Naan ready' nu sollalam, aana English-la '{subj} {be_verb} {adj}' nu '{be_verb}' kandippa varanum!",
                "three_natural_examples": [
                    "I am ready for rotational shifts.",
                    "She is confident about handling customer calls.",
                    "They are comfortable with the training schedule.",
                ],
                "similar_exercise": {
                    "prompt": "Fix: 'I comfortable with night shifts.'",
                    "options": ["I am comfortable with night shifts.", "I do comfortable with night shifts.", "I have comfortable with night shifts.", "Comfortable I with night shifts."],
                    "correct_answer": "I am comfortable with night shifts.",
                },
            }
    return None


def analyze_sentences_deeply(text: str) -> Dict[str, Any]:
    """Perform deep Module 2 analysis returning 9-part educational breakdown per mistake."""
    cleaned = re.sub(r"\s+", " ", (text or "").strip())
    if not cleaned:
        return {
            "original_text": "",
            "corrected_text": "",
            "mistakes_found": [],
            "mistake_count": 0,
            "is_clean": False,
        }

    mistakes: List[Dict[str, Any]] = []
    seen_rules = set()
    corrected_text = cleaned

    for entry in RICH_MISTAKE_CATALOG:
        m = re.search(entry["pattern"], cleaned, re.IGNORECASE)
        if m and entry["rule_key"] not in seen_rules:
            seen_rules.add(entry["rule_key"])
            if entry.get("replace_pat"):
                pat, repl = entry["replace_pat"]
                corrected_text = re.sub(pat, repl, corrected_text, flags=re.IGNORECASE)
            # Extract sentence containing the match
            orig_sent = cleaned
            for s in re.split(r"(?<=[.!?])\s+", cleaned):
                if m.group(0).lower() in s.lower():
                    orig_sent = s.strip()
                    break
            sent_corrected = orig_sent
            if entry.get("replace_pat"):
                pat, repl = entry["replace_pat"]
                sent_corrected = re.sub(pat, repl, sent_corrected, flags=re.IGNORECASE)
            sent_corrected = build_natural_rewrite(sent_corrected, [])

            mistakes.append(
                {
                    "rule_key": entry["rule_key"],
                    "category": entry["category"],
                    "original_sentence": orig_sent,
                    "corrected_sentence": sent_corrected,
                    "exact_mistake": f"{entry['exact_mistake']} ('{m.group(0).strip()}')",
                    "why_wrong": entry["why_wrong"],
                    "grammar_rule": entry["grammar_rule"],
                    "tanglish_explanation": entry["tanglish"],
                    "three_natural_examples": entry["examples"],
                    "similar_exercise": entry["exercise"],
                }
            )

    inc = _detect_incomplete_or_missing_verb(cleaned)
    if inc and inc["rule_key"] not in seen_rules:
        mistakes.append(inc)
        corrected_text = corrected_text.replace(inc["original_sentence"], inc["corrected_sentence"])

    corrected_text = build_natural_rewrite(corrected_text, [])

    return {
        "original_text": cleaned,
        "corrected_text": corrected_text,
        "mistakes_found": mistakes,
        "mistake_count": len(mistakes),
        "is_clean": len(mistakes) == 0,
    }


def log_mistakes_for_profile(
    db: Session, profile_id: int, text: str, source_mode: str = "analyzer"
) -> Dict[str, Any]:
    """Analyze text and persist any detected mistakes into the learner's Mistake Notebook."""
    analysis = analyze_sentences_deeply(text)
    now = datetime.now(timezone.utc)

    for item in analysis["mistakes_found"]:
        existing = (
            db.query(GrammarMistakeRecord)
            .filter(
                GrammarMistakeRecord.profile_id == profile_id,
                GrammarMistakeRecord.rule_key == item["rule_key"],
                GrammarMistakeRecord.mastered == False,
            )
            .first()
        )
        if existing:
            existing.occurrence_count += 1
            existing.original_sentence = item["original_sentence"]
            existing.corrected_sentence = item["corrected_sentence"]
            existing.exact_mistake = item["exact_mistake"]
            existing.source_mode = source_mode
            existing.last_seen_at = now
            db.add(existing)
        else:
            db.add(
                GrammarMistakeRecord(
                    profile_id=profile_id,
                    source_mode=source_mode,
                    mistake_category=item["category"],
                    rule_key=item["rule_key"],
                    original_sentence=item["original_sentence"],
                    corrected_sentence=item["corrected_sentence"],
                    exact_mistake=item["exact_mistake"],
                    why_wrong=item["why_wrong"],
                    grammar_rule=item["grammar_rule"],
                    tanglish_explanation=item["tanglish_explanation"],
                    examples_json=item["three_natural_examples"],
                    similar_exercise_json=item["similar_exercise"],
                    occurrence_count=1,
                    mastered=False,
                    created_at=now,
                    last_seen_at=now,
                )
            )
    db.flush()
    return analysis
