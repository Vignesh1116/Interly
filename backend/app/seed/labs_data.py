"""Seed data for Sentence Formation Lab, Listening & Pronunciation, Typing, Email Lab, and GD Training."""

SENTENCE_LAB_DRILLS = [
    {
        "id": "sl-tamil-1",
        "category": "Tamil-to-English Natural Patterns",
        "tamil_thought": "Naan nethu interview-ku ponen, aana konjam late aayiduchu.",
        "literal_trap": "Yesterday I interview went, but little late became. (Word-by-word Tamil order)",
        "tanglish_tip": "English-la subject + verb + place + time order follow pannunga: 'I attended an interview yesterday, and I arrived a bit late.'",
        "natural_target": "I attended an interview yesterday, but I arrived a little late.",
        "keywords": ["attended", "interview", "yesterday", "arrived", "late"],
    },
    {
        "id": "sl-tamil-2",
        "category": "Tamil-to-English Natural Patterns",
        "tamil_thought": "Enaku English puriyum, aana pesurappo bayama irukku.",
        "literal_trap": "For me English understands, but speaking time fear is coming.",
        "tanglish_tip": "'I can understand English well, but I feel nervous when I speak.' — 'feel nervous' natural pattern!",
        "natural_target": "I understand English well, but I feel nervous while speaking.",
        "keywords": ["understand", "english", "feel", "nervous", "speaking"],
    },
    {
        "id": "sl-daily-1",
        "category": "Daily-Use English Sentences",
        "tamil_thought": "Konjam wait pannunga, naan check panni solren.",
        "literal_trap": "Little wait do, I check doing will tell.",
        "tanglish_tip": "Polite workplace sentence: 'Could you please hold on for a moment while I check this for you?'",
        "natural_target": "Please hold on for a moment while I check this for you.",
        "keywords": ["please", "hold", "moment", "check"],
    },
    {
        "id": "sl-work-1",
        "category": "Workplace Communication",
        "tamil_thought": "Intha problem-a naan senior kitta escalate panren.",
        "literal_trap": "This problem I to senior escalating.",
        "tanglish_tip": "Office-la clear-aa solla: 'I will escalate this issue to my senior and update you shortly.'",
        "natural_target": "I will escalate this issue to my supervisor and update you shortly.",
        "keywords": ["escalate", "issue", "update", "shortly"],
    },
    {
        "id": "sl-work-2",
        "category": "Professional Communication",
        "tamil_thought": "Ungaluku vera ethavathu help venuma?",
        "literal_trap": "For you any other help want?",
        "tanglish_tip": "Call closing-la standard phrase: 'Is there anything else I can assist you with today?'",
        "natural_target": "Is there anything else I can assist you with today?",
        "keywords": ["anything", "else", "assist", "today"],
    },
    {
        "id": "sl-interview-1",
        "category": "Interview Sentence Formation",
        "tamil_thought": "Naan fresher thaan, aana seekirama kathukkuven.",
        "literal_trap": "I fresher only, but fastly I will learn.",
        "tanglish_tip": "Confident fresher phrasing: 'Although I am a fresher, I am a quick learner and eager to contribute.'",
        "natural_target": "Although I am a fresher, I am a quick learner and eager to contribute.",
        "keywords": ["fresher", "quick", "learner", "contribute"],
    },
    {
        "id": "sl-question-1",
        "category": "Question Formation",
        "tamil_thought": "Intha claim eppo submit pannanga?",
        "literal_trap": "This claim when they submitted?",
        "tanglish_tip": "WH + did/was order: 'When was this claim submitted?' or 'When did you submit this claim?'",
        "natural_target": "When was this claim submitted?",
        "keywords": ["when", "claim", "submitted"],
    },
    {
        "id": "sl-negative-1",
        "category": "Negative Sentence Formation",
        "tamil_thought": "Enaku night shift-la entha problem-um illa.",
        "literal_trap": "To me in night shift no problem is not.",
        "tanglish_tip": "Positive-sounding clear negative: 'I have no issues working night shifts.' or 'I am comfortable with night shifts.'",
        "natural_target": "I have no issue working night shifts and I am flexible with timings.",
        "keywords": ["no", "issue", "night", "shifts"],
    },
    {
        "id": "sl-tense-1",
        "category": "Past, Present & Future Practice",
        "tamil_thought": "Nethu practice pannen, innaiku test ezhuthuren, naalaiku interview attend pannuven.",
        "literal_trap": "Yesterday practiced, today writing, tomorrow attending.",
        "tanglish_tip": "Same sentence-la 3 tenses balance pannunga: 'I practiced yesterday, I am taking a test today, and I will attend an interview tomorrow.'",
        "natural_target": "I practiced yesterday, I am taking a test today, and I will attend an interview tomorrow.",
        "keywords": ["practiced", "yesterday", "today", "tomorrow", "will"],
    },
]

SENTENCE_EXPANSION_EXERCISES = [
    {
        "id": "exp-1",
        "basic": "I completed my degree.",
        "tanglish_hint": "Degree name, recent timing, and career goal add panni expand pannunga.",
        "improved": "I recently completed my postgraduate degree and I am looking for an opportunity to begin my professional career.",
    },
    {
        "id": "exp-2",
        "basic": "I want this job.",
        "tanglish_hint": "Why this company/role + what value you bring nu add pannunga.",
        "improved": "I am excited about this customer support role because it matches my communication strengths and gives me a chance to grow with your team.",
    },
    {
        "id": "exp-3",
        "basic": "I can speak English.",
        "tanglish_hint": "Daily practice + customer-friendly clarity pathi sollunga.",
        "improved": "I can communicate clearly in English and I practice daily to ensure customers feel heard and understood.",
    },
    {
        "id": "exp-4",
        "basic": "Sorry for the delay.",
        "tanglish_hint": "Polite apology + reason + clear action timeline add pannunga.",
        "improved": "I sincerely apologize for the delay in getting back to you; I have reviewed your account and resolved the issue.",
    },
    {
        "id": "exp-5",
        "basic": "I worked on a college project.",
        "tanglish_hint": "Your specific role + teamwork + outcome add pannunga.",
        "improved": "During my final semester, I collaborated with a three-member team on a web project where I handled documentation and user testing.",
    },
]

SENTENCE_REARRANGEMENT_PUZZLES = [
    {
        "id": "rearr-1",
        "tokens": ["thank", "you", "for", "calling", "customer", "support", "today"],
        "answer": "Thank you for calling customer support today.",
        "tanglish": "Standard polite call greeting order.",
    },
    {
        "id": "rearr-2",
        "tokens": ["could", "you", "please", "verify", "your", "date", "of", "birth"],
        "answer": "Could you please verify your date of birth?",
        "tanglish": "Polite verification question (AR Caller / Voice process).",
    },
    {
        "id": "rearr-3",
        "tokens": ["although", "i", "am", "a", "fresher", "i", "learn", "quickly"],
        "answer": "Although I am a fresher, I learn quickly.",
        "tanglish": "Contrast clause first, main clause second.",
    },
    {
        "id": "rearr-4",
        "tokens": ["i", "am", "comfortable", "working", "in", "rotational", "shifts"],
        "answer": "I am comfortable working in rotational shifts.",
        "tanglish": "Clear HR shift flexibility statement.",
    },
    {
        "id": "rearr-5",
        "tokens": ["please", "let", "me", "know", "if", "you", "need", "assistance"],
        "answer": "Please let me know if you need assistance.",
        "tanglish": "Polite email closing line.",
    },
]

ERROR_CORRECTION_CHALLENGES = [
    {
        "id": "err-1",
        "wrong": "Myself Vignesh and I am belong to Trichy.",
        "correct": "My name is Vignesh, and I am from Trichy.",
        "tanglish": "'Myself' and 'am belong' rendu-me avoid pannanum.",
    },
    {
        "id": "err-2",
        "wrong": "I didn't knew that the walk-in started at 9 AM.",
        "correct": "I didn't know that the walk-in started at 9 AM.",
        "tanglish": "'Didn't' pakkathula base verb 'know' varanum.",
    },
    {
        "id": "err-3",
        "wrong": "We discussed about the claim denial reason with the payer.",
        "correct": "We discussed the claim denial reason with the payer.",
        "tanglish": "'Discuss' kooda 'about' podakoodathu.",
    },
    {
        "id": "err-4",
        "wrong": "One of my friend are working in an RCM company.",
        "correct": "One of my friends is working in an RCM company.",
        "tanglish": "'One of my' + plural noun ('friends') + singular verb ('is').",
    },
]

LISTENING_EXERCISES = [
    {
        "id": "list-workplace-1",
        "category": "Workplace Conversation",
        "title": "Team Lead & New Joinee Briefing",
        "tanglish_tip": "Audio play panni key details note pannunga: shift timing, break time, and supervisor contact.",
        "dialogue": [
            {"speaker": "Team Lead", "text": "Good morning, Arjun. Welcome to the morning operations shift. Your login starts at 8:30 AM sharp, and your lunch break is at 1:00 PM."},
            {"speaker": "Arjun", "text": "Thank you, ma'am. Where should I check my daily ticket queue?"},
            {"speaker": "Team Lead", "text": "Open the Support Desk portal and filter by 'Priority High'. If any ticket stays unresolved for more than two hours, escalate it to Priya at desk four."},
        ],
        "questions": [
            {"q": "What time does Arjun's login start?", "options": ["8:00 AM", "8:30 AM", "9:00 AM", "1:00 PM"], "answer": "8:30 AM"},
            {"q": "When should Arjun escalate a Priority High ticket?", "options": ["Immediately", "After 30 minutes", "If unresolved for more than 2 hours", "At the end of the week"], "answer": "If unresolved for more than 2 hours"},
        ],
    },
    {
        "id": "list-cs-1",
        "category": "Customer Service Call",
        "title": "Handling a Delayed Refund Inquiry",
        "tanglish_tip": "Agent epdi empathy kaatti calm-aa timeline solranga nu gavanichu kelunga.",
        "dialogue": [
            {"speaker": "Customer", "text": "Hi, I cancelled my order five days ago, and I still haven't received my refund of 1,450 rupees."},
            {"speaker": "Agent", "text": "I completely understand your concern, sir, and I apologize for the wait. May I have your order number to check the refund status?"},
            {"speaker": "Customer", "text": "Yes, it is ORD-8842."},
            {"speaker": "Agent", "text": "Thank you. I see the refund was initiated yesterday by our billing team. Banks typically take two to three business days to credit the amount, so it should reflect by Thursday."},
        ],
        "questions": [
            {"q": "When was the refund initiated by the billing team?", "options": ["Five days ago", "Yesterday", "Today morning", "Last week"], "answer": "Yesterday"},
            {"q": "By which day should the refund reflect in the customer's bank?", "options": ["Monday", "Wednesday", "Thursday", "Saturday"], "answer": "Thursday"},
        ],
    },
    {
        "id": "list-hr-1",
        "category": "HR Interview Audio",
        "title": "HR Screening Call Invitation",
        "tanglish_tip": "Walk-in / HR call-la date, venue, documents ennanna kekkuranga nu listen pannunga.",
        "dialogue": [
            {"speaker": "HR Recruiter", "text": "Hello, am I speaking with Karthik? This is Divya from Meridian Healthcare Services regarding your AR Caller application."},
            {"speaker": "Karthik", "text": "Yes, ma'am, good afternoon!"},
            {"speaker": "HR Recruiter", "text": "We would like to invite you for an in-person walk-in round this Friday at 10:30 AM at our Tidel Park office. Please carry two copies of your resume and one government ID proof."},
        ],
        "questions": [
            {"q": "Which role is the HR calling about?", "options": ["Technical Support", "AR Caller", "Telecaller", "Chat Support"], "answer": "AR Caller"},
            {"q": "What documents did HR ask Karthik to carry?", "options": ["College mark sheets only", "Two copies of resume and one government ID proof", "Passport and bank passbook", "No documents needed"], "answer": "Two copies of resume and one government ID proof"},
        ],
    },
]

CONFUSED_WORDS = [
    {"pair": "Accept vs Except", "meaning_1": "Accept = agree to receive / say yes (I accept the offer).", "meaning_2": "Except = excluding (Everyone came except Ravi).", "tanglish": "Accept = othukkarathu; Except = adha thavira."},
    {"pair": "Affect vs Effect", "meaning_1": "Affect (verb) = influence (Rain affected traffic).", "meaning_2": "Effect (noun) = result (The effect was positive).", "tanglish": "Affect = seyal (verb); Effect = vilaiu/result (noun)."},
    {"pair": "Advice vs Advise", "meaning_1": "Advice (noun) = guidance (Thank you for your advice).", "meaning_2": "Advise (verb) = recommend (I advise you to practice).", "tanglish": "c = noun, s = verb!"},
    {"pair": "Lose vs Loose", "meaning_1": "Lose = misplace or fail to win (Don't lose confidence).", "meaning_2": "Loose = not tight (This shirt is loose).", "tanglish": "Lose = izhakkarathu; Loose = tight illaathathu."},
    {"pair": "Stationary vs Stationery", "meaning_1": "Stationary = not moving (A stationary car).", "meaning_2": "Stationery = pens, paper, notebooks (Office stationery).", "tanglish": "e for Envelope -> Stationery (pen/paper)!"},
    {"pair": "Principal vs Principle", "meaning_1": "Principal = college head or main amount.", "meaning_2": "Principle = moral rule or core truth (Honesty is a core principle).", "tanglish": "Principle = kolgai/rule."},
]

STRESS_LESSONS = [
    {
        "title": "Word Stress: Noun vs Verb Pairs",
        "rule": "For many 2-syllable words, stress the FIRST syllable when it is a noun, and the SECOND syllable when it is a verb.",
        "tanglish": "Orey word noun-aa iruntha mudhal part azhuthi sollunga; verb-aa iruntha second part azhuthi sollunga!",
        "examples": [
            "PRE-sent (a gift / noun) vs pre-SENT (to show / verb)",
            "RE-cord (a file / noun) vs re-CORD (to capture audio / verb)",
            "PRO-gress (improvement / noun) vs pro-GRESS (to move forward / verb)",
        ],
    },
    {
        "title": "Sentence Stress: Highlight Key Information",
        "rule": "Stress content words (nouns, main verbs, numbers, negatives) and keep helper words light so customers hear what matters.",
        "tanglish": "Ellathaiyum orey volume-la sollaama, numbers, dates, and action words-a clear-aa azhuthi sollunga.",
        "examples": [
            "Your claim was DENIED on MARCH TWELFTH due to a MISSING CODE.",
            "I am COMFORTABLE working in ROTATIONAL SHIFTS.",
        ],
    },
]

TYPING_PASSAGES = [
    {
        "id": "type-cs",
        "title": "Customer Support Resolution",
        "text": "Thank you for contacting our support desk today. I have reviewed your account details and confirmed that your replacement order is scheduled for dispatch tomorrow morning. Please let me know if you need any further assistance.",
    },
    {
        "id": "type-rcm",
        "title": "US Healthcare AR Follow-up",
        "text": "Good morning, I am calling from Apex Medical Billing regarding an unpaid insurance claim for patient verification. Could you please confirm the claim received date, adjudication status, and expected payment timeline for our records?",
    },
    {
        "id": "type-email",
        "title": "Professional Office Update",
        "text": "Dear team, please find the updated daily report attached to this message. All priority tickets from the morning shift have been resolved, and the remaining pending items have been assigned for afternoon follow-up.",
    },
]

EMAIL_SCENARIOS = [
    {
        "id": "email-job-app",
        "title": "Job Application Email",
        "prompt": "Write an email applying for a Customer Support Executive / Voice Process opening after seeing a walk-in/job posting.",
        "tanglish": "Subject clear-aa irukkanum (Role + Your Name), polite greeting, degree & communication strength, resume attached note, polite closing.",
        "keywords": ["application", "resume", "attached", "communication", "interview"],
        "sample_subject": "Application for Customer Support Executive Role – Vignesh B",
        "sample_body": "Dear Hiring Manager,\n\nI am writing to express my interest in the Customer Support Executive position at your organization. I recently completed my degree and possess strong spoken English, active listening, and problem-solving skills.\n\nPlease find my resume attached for your review. I would welcome the opportunity to attend an interview at your convenience.\n\nBest regards,\nVignesh B\n+91-9876543210",
    },
    {
        "id": "email-reschedule",
        "title": "Interview Reschedule Request",
        "prompt": "You have an unavoidable college exam / family medical urgency at the scheduled interview time. Politely ask to reschedule.",
        "tanglish": "Thank you for shortlisting -> clear polite reason -> suggest two alternate time slots -> apology for inconvenience.",
        "keywords": ["reschedule", "interview", "available", "inconvenience", "appreciate"],
        "sample_subject": "Request to Reschedule Interview – AR Caller Position",
        "sample_body": "Dear Divya,\n\nThank you for inviting me for the AR Caller interview scheduled for Thursday at 10:00 AM. Due to an urgent university certificate verification on that morning, I kindly request if we could reschedule my slot.\n\nI am available anytime on Friday or Saturday morning. I apologize for any inconvenience caused and appreciate your understanding.\n\nSincerely,\nKarthik R",
    },
    {
        "id": "email-leave",
        "title": "Planned Leave Request Email",
        "prompt": "Request one day of planned leave from your Team Lead and mention how your tasks will be covered.",
        "tanglish": "Date clear-aa sollunga + handover plan mention pannunga + reachable-aa iruppen nu sollunga.",
        "keywords": ["leave", "date", "handover", "team", "approve"],
        "sample_subject": "Leave Request for Friday, 20 December",
        "sample_body": "Dear Priya,\n\nI would like to request one day of planned leave on Friday, 20 December, to attend a family function. I have already briefed Rahul on my pending follow-up tickets so there will be no delay in SLA.\n\nI will be reachable by phone for any urgent clarification. Please let me know if this is approved.\n\nBest regards,\nArjun",
    },
    {
        "id": "email-complaint",
        "title": "Customer Complaint Response",
        "prompt": "A customer received a damaged product and sent an angry email. Reply with empathy, apology, and clear resolution.",
        "tanglish": "Apologize sincerely -> acknowledge frustration -> state exact action & timeline -> offer further help.",
        "keywords": ["apologize", "replacement", "order", "hours", "assistance"],
        "sample_subject": "Resolution for Your Order #4521 – Replacement Initiated",
        "sample_body": "Dear Mr. Kumar,\n\nThank you for bringing this to our attention, and please accept our sincere apologies for delivering a damaged item. We completely understand how disappointing this experience must be.\n\nWe have already initiated a priority replacement for your order, which will be delivered within 48 hours at no extra cost. Please let us know if you need any further assistance.\n\nWarm regards,\nCustomer Care Team",
    },
    {
        "id": "email-followup",
        "title": "Post-Interview Follow-Up Email",
        "prompt": "You attended a walk-in interview 3 days ago and haven't heard back yet. Send a polite follow-up.",
        "tanglish": "Thank the interviewer -> mention interview date & role -> express continued interest -> polite ask for update.",
        "keywords": ["thank", "interview", "update", "role", "looking forward"],
        "sample_subject": "Follow-Up on AR Caller Interview – 14 December",
        "sample_body": "Dear Hiring Team,\n\nThank you for speaking with me during the AR Caller walk-in interview on 14 December. I enjoyed learning about your healthcare RCM team and remain very enthusiastic about the opportunity.\n\nCould you please share an update on the next steps in the selection process? Thank you for your time and consideration.\n\nBest regards,\nVignesh B",
    },
]

GD_TOPICS = [
    {"id": "gd-ai", "title": "Artificial Intelligence: Opportunity or Threat?", "tanglish": "AI jobs-a change pannuthu, aana human empathy, communication & upskilling iruntha opportunity than.", "for_points": ["Automates repetitive tasks and boosts accuracy", "Creates new tech-assisted support roles"], "against_points": ["Reduces purely manual entry-level tasks", "Requires continuous upskilling"]},
    {"id": "gd-social", "title": "Social Media: Boon or Bane?", "tanglish": "Networking & learning-ku boon; screen addiction & misinformation-ku bane. Balanced usage key.", "for_points": ["Free access to job updates, learning videos, and networking", "Helps small businesses reach customers"], "against_points": ["Distracts students from deep focus", "Spreads unverified rumors quickly"]},
    {"id": "gd-wfh", "title": "Work From Home vs Work From Office", "tanglish": "WFH saves travel time; Office helps freshers learn faster from mentors and build team bonding.", "for_points": ["Office improves collaboration, mentoring, and work discipline", "WFH saves commute time and improves flexibility"], "against_points": ["Pure WFH can cause isolation for freshers", "Daily long commutes drain energy"]},
    {"id": "gd-edu", "title": "Online Education vs Offline Education", "tanglish": "Online affordable & flexible; Offline gives live peer interaction, discipline, and practical labs.", "for_points": ["Online reaches rural learners anytime", "Offline builds social confidence and instant teacher feedback"], "against_points": ["Online suffers from low attention and screen fatigue", "Offline costs more and has fixed schedules"]},
    {"id": "gd-comm-tech", "title": "Communication Skills vs Technical Skills", "tanglish": "Technical knowledge entry tharum; Communication growth, teamwork, and client trust tharum. Both matter!", "for_points": ["Clear communication explains ideas and calms clients", "Technical skill delivers core product accuracy"], "against_points": ["Without communication, talent stays unseen", "Without domain skill, communication alone isn't enough"]},
    {"id": "gd-tech-life", "title": "Impact of Technology in Daily Life", "tanglish": "UPI, maps, healthcare, learning easy aayiduchu; aana over-dependence & privacy risk irukku.", "for_points": ["Instant payments, remote healthcare, fast information", "Saves hours of manual errands"], "against_points": ["Reduces face-to-face family conversations", "Cyber fraud risks require awareness"]},
    {"id": "gd-teamwork", "title": "Importance of Teamwork in Organizations", "tanglish": "Shared goals, faster problem solving, diverse strengths — no single person knows everything.", "for_points": ["Divides complex workload fairly", "Encourages peer support during peak shifts"], "against_points": ["Needs clear communication to avoid conflict", "Accountability must remain transparent"]},
    {"id": "gd-women", "title": "Women in the Modern Workplace", "tanglish": "Diverse leadership improves company culture, innovation, and fairness. Safe transport & equal pay crucial.", "for_points": ["Drives diverse decision-making and empathy", "Strengthens economic independence"], "against_points": ["Need better night-shift safety and flexible policies", "Bias must be actively removed"]},
    {"id": "gd-digital-india", "title": "Digital India: Progress and Challenges", "tanglish": "UPI & e-governance huge success; rural internet reliability & digital literacy innum valaranum.", "for_points": ["World-leading UPI digital payments and online services", "Empowers startups and remote jobs"], "against_points": ["Digital divide in remote areas", "Need stronger cybersecurity awareness"]},
    {"id": "gd-exp-edu", "title": "Is Experience More Important Than Education?", "tanglish": "Education gives theory & discipline; Experience gives real-world speed & judgment. Freshers need internships!", "for_points": ["Experience builds crisis-handling instincts", "Education provides structured foundation and ethics"], "against_points": ["Relying only on experience shuts out talented freshers", "Degrees without practice fall short"]},
]

GD_PHRASES = [
    {"stage": "Starting a GD", "tanglish": "First pesa chance kidaicha calm-aa topic define panni start pannunga.", "phrases": ["Good morning everyone. Today's topic is very relevant to us...", "Let us begin by understanding what this topic means in practical life...", "I would like to initiate the discussion with a balanced perspective..."]},
    {"stage": "Expressing an Opinion", "tanglish": "Unga point clear-aa oru reason-oda sollunga.", "phrases": ["In my opinion, the key factor here is...", "I strongly believe that... because...", "From a practical point of view..."]},
    {"stage": "Agreeing Politely", "tanglish": "Innoruthar point nalla iruntha support panni unga point add pannunga.", "phrases": ["I completely agree with my colleague's point about...", "Adding to what Priya just mentioned...", "That is a valid point, and to support it further..."]},
    {"stage": "Disagreeing Politely", "tanglish": "Thappu nu direct-aa sanda podathinga; respectful-aa vera angle kaatunga.", "phrases": ["I respect your perspective, however I see it slightly differently...", "That works in some cases, though we should also consider...", "While I understand your point, another side to consider is..."]},
    {"stage": "Entering an Ongoing Discussion", "tanglish": "Ellarum pesumbothu interrupt pannaama polite-aa entry edunga.", "phrases": ["Excuse me friends, may I add a quick point here?", "I would like to share one example related to this...", "If I may step in for a moment..."]},
    {"stage": "Handling Interruptions", "tanglish": "Yaaravathu naduvula pesina kovapadaama calm-aa finish pannunga.", "phrases": ["Please give me ten seconds to finish this point, and then I'd love to hear yours.", "Sure, let me just wrap up this thought..."]},
    {"stage": "Concluding a GD", "tanglish": "Last-la both sides summarize panni neutral conclusion sollunga.", "phrases": ["To summarize our discussion, we heard both opportunities and challenges...", "In conclusion, a balanced approach seems to be the best way forward.", "Thank you everyone for sharing thoughtful views."]},
]

SITUATION_CONSTRUCTION_DRILLS = [
    {
        "id": "sit-1",
        "tier": "foundational",
        "title": "Simple & Negative Daily Statements",
        "situation": "You arrived on time at the walk-in venue, and you do not have any problem waiting 20 minutes.",
        "tanglish_hint": "Positive + Negative sentence pair build pannunga: 'I arrived on time, and I don't have any issue waiting.'",
        "target_pattern": "I arrived on time, and I don't have any issue waiting for twenty minutes.",
    },
    {
        "id": "sit-2",
        "tier": "foundational",
        "title": "Past Experience & Future Plan",
        "situation": "Explain one thing you practiced yesterday and one thing you will improve tomorrow.",
        "tanglish_hint": "Yesterday -> Simple Past (V2). Tomorrow -> will + V1.",
        "target_pattern": "Yesterday I practiced ten HR questions, and tomorrow I will work on reducing filler words.",
    },
    {
        "id": "sit-3",
        "tier": "advanced",
        "title": "Connected Opinion + Reason + Example",
        "situation": "Explain why active listening helps resolve customer complaints faster.",
        "tanglish_hint": "Use 'because' + 'for example' in two connected sentences.",
        "target_pattern": "Active listening helps resolve complaints faster because customers feel respected and share exact details. For example, letting a caller finish speaking reveals the real billing date immediately.",
    },
    {
        "id": "sit-4",
        "tier": "advanced",
        "title": "Complex Professional Explanation",
        "situation": "Explain politely to a manager why a ticket was delayed due to missing customer verification, while reassuring it will close today.",
        "tanglish_hint": "Use 'Although...' or 'Because...' + clear resolution timeline.",
        "target_pattern": "Although ticket #402 was delayed while waiting for customer ID verification, I have now received the document and will close it before 4 PM.",
    },
]

PARAGRAPH_WRITING_PROMPTS = [
    {
        "id": "para-1",
        "title": "Independent Paragraph: Why Spoken English Matters for My Career",
        "prompt": "Write a 4–6 sentence paragraph explaining why you want to master natural English without memorizing scripts. Include an opening idea, a reason, a personal example, and a closing sentence.",
        "tanglish_hint": "Tamil-la yosikaama direct English-la 4–6 connected sentences ezhuthunga. Mistake vanthalum paravala — analyzer check pannum!",
    },
    {
        "id": "para-2",
        "title": "Independent Paragraph: Handling a Difficult Situation Calmly",
        "prompt": "Write a 4–6 sentence paragraph describing a tough day or problem you solved recently, using past tense accurately and connecting ideas with 'so', 'because', or 'although'.",
        "tanglish_hint": "Situation -> Action -> Result nu step-by-step-aa ezhuthunga.",
    },
    {
        "id": "para-3",
        "title": "Independent Paragraph: My First 90 Days in a New Job",
        "prompt": "Write a 4–6 sentence professional paragraph about how you will learn processes, collaborate with your team, and earn trust in your first 90 days.",
        "tanglish_hint": "Future plans ('I will...', 'My focus will be...') use panni professional-aa ezhuthunga.",
    },
]

CONTEXTUAL_VOCABULARY = [
    {
        "category": "Everyday English",
        "items": [
            {"word": "Catch up", "meaning": "Update each other or finish delayed work.", "context_sentence": "Let me catch up on the messages I missed this morning.", "tanglish": "Miss aanatha thirumba cover panrathu."},
            {"word": "Sort out", "meaning": "Organize or fix a messy issue.", "context_sentence": "Don't worry, we will sort out the schedule before noon.", "tanglish": "Oru problem-a sari panrathu."},
            {"word": "Run late", "meaning": "Be behind schedule.", "context_sentence": "I am running ten minutes late due to heavy rain.", "tanglish": "Konjam late aaguthu."},
        ],
    },
    {
        "category": "Workplace English",
        "items": [
            {"word": "Follow up", "meaning": "Check progress after an earlier email or call.", "context_sentence": "I will follow up with the insurance team tomorrow morning.", "tanglish": "Munnaadi pesunatha thirumba check panrathu."},
            {"word": "Escalate", "meaning": "Pass an unresolved issue to a senior/supervisor.", "context_sentence": "Since the refund is stuck for 7 days, I will escalate it to the billing lead.", "tanglish": "Senior kitta urgent-aa pass panrathu."},
            {"word": "Handover", "meaning": "Transfer pending tasks clearly to the next shift.", "context_sentence": "She gave a clear handover of all priority tickets before logging off.", "tanglish": "Shift mudiyumbothu next person-ku task notes koduppathu."},
        ],
    },
    {
        "category": "Interview Vocabulary",
        "items": [
            {"word": "Adaptable", "meaning": "Able to adjust quickly to new shifts, tools, or rules.", "context_sentence": "As a fresher, I am adaptable and comfortable learning new software quickly.", "tanglish": "Puthu environment/shift-ku seekiram adjust aagurathu."},
            {"word": "Accountability", "meaning": "Taking ownership of your work and mistakes.", "context_sentence": "I believe accountability builds trust within a support team.", "tanglish": "Poruppu eduthukkarathu."},
            {"word": "Articulate", "meaning": "Express ideas clearly and calmly.", "context_sentence": "Practice helps me articulate my thoughts without translating from Tamil.", "tanglish": "Mind-la irukiratha theliva pesurathu."},
        ],
    },
    {
        "category": "Customer Service Vocabulary",
        "items": [
            {"word": "Inconvenience", "meaning": "Trouble or difficulty caused to a customer.", "context_sentence": "I sincerely apologize for the inconvenience caused by the delay.", "tanglish": "Customer-ku nadantha asowgariyam / siramam."},
            {"word": "Reassure", "meaning": "Remove fear or doubt and give confidence.", "context_sentence": "Let me reassure you that your replacement is already on the way.", "tanglish": "Bayam illama nambikkai tharuvathu."},
            {"word": "Verify", "meaning": "Confirm details accurately before acting.", "context_sentence": "Could you please verify your date of birth so I can open your account?", "tanglish": "Details sariya irukka nu check panrathu."},
        ],
    },
    {
        "category": "Professional Expressions",
        "items": [
            {"word": "From my perspective", "meaning": "Polite way to introduce your opinion.", "context_sentence": "From my perspective, listening patiently solves half the issue.", "tanglish": "Ennudaiya paarvaiyil / opinion-la."},
            {"word": "I appreciate your patience", "meaning": "Thanking someone calmly while they wait.", "context_sentence": "Thank you for holding; I truly appreciate your patience.", "tanglish": "Wait pannathuku nandri nu polite-aa solrathu."},
            {"word": "To put it simply", "meaning": "Summarizing a technical or complex point cleanly.", "context_sentence": "To put it simply, clearing browser cache refreshes broken login data.", "tanglish": "Simple-aa sollanum na."},
        ],
    },
]

