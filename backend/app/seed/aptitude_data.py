"""Seed data for Aptitude & Recruitment Assessments: Verbal, Quantitative, Logical."""

# Tuple format:
# (category, topic, difficulty, question_type, prompt, options, correct_answer, explanation, tanglish_note)

APTITUDE_QUESTIONS = [
    # --- VERBAL ABILITY (10 topics) ---
    ("verbal", "Synonyms", "easy", "mcq", "Choose the word closest in meaning to 'PROMPT' (e.g., prompt reply):", ["Delayed", "Immediate", "Careless", "Silent"], "Immediate", "'Prompt' means done quickly or without delay.", "'Prompt reply' na udane anuppura reply -> Immediate."),
    ("verbal", "Synonyms", "medium", "mcq", "Choose the synonym of 'CONCISE':", ["Wordy", "Brief and clear", "Confusing", "Incomplete"], "Brief and clear", "'Concise' means giving a lot of information clearly in a few words.", "Short-aa clear-aa solrathu -> Concise."),
    ("verbal", "Synonyms", "hard", "mcq", "Choose the synonym of 'MITIGATE':", ["Worsen", "Lessen the severity of", "Ignore", "Postpone"], "Lessen the severity of", "'Mitigate' means to make something less severe or painful.", "Problem intensity-a kuraikkirathu -> Mitigate."),

    ("verbal", "Antonyms", "easy", "mcq", "Choose the opposite of 'POLITE':", ["Courteous", "Rude", "Calm", "Helpful"], "Rude", "'Rude' is the antonym of 'polite'.", "Polite opposite Rude."),
    ("verbal", "Antonyms", "medium", "mcq", "Choose the antonym of 'MANDATORY':", ["Compulsory", "Optional", "Strict", "Essential"], "Optional", "'Mandatory' means required; 'optional' means not required.", "Mandatory = kandippa; Optional = viruppam iruntha."),
    ("verbal", "Antonyms", "hard", "mcq", "Choose the antonym of 'AMBIGUOUS':", ["Unclear", "Vague", "Explicit", "Doubtful"], "Explicit", "'Ambiguous' means unclear/open to multiple meanings; 'explicit' means crystal clear.", "Ambiguous opposite Explicit (clear)."),

    ("verbal", "Fill in the Blanks", "easy", "mcq", "The agent ____ the customer's concern patiently.", ["listened to", "listened", "hearing", "listen"], "listened to", "'Listen' requires the preposition 'to' before an object.", "'Listen' pakkathula 'to' varanum."),
    ("verbal", "Fill in the Blanks", "medium", "mcq", "Due to heavy rain, the walk-in drive was ____ by one hour.", ["called up", "put off", "brought in", "taken over"], "put off", "'Put off' means postponed.", "'Put off' phrasal verb = postpone panrathu."),
    ("verbal", "Fill in the Blanks", "hard", "mcq", "Despite facing tight deadlines, she maintained remarkable ____.", ["composure", "compliment", "complaint", "compliance"], "composure", "'Composure' means calmness under pressure.", "Pressure-la calm-aa iruppathu = Composure."),

    ("verbal", "Error Identification", "easy", "mcq", "Find the error: 'She is working (A) / in this company (B) / since three years. (C) / No error (D)'", ["A", "B", "C", "D"], "C", "Use 'has been working ... for three years' (duration uses 'for' + present perfect continuous).", "3 years duration-ku 'for' + 'has been working' varanum."),
    ("verbal", "Error Identification", "medium", "mcq", "Find the error: 'Neither the manager (A) / nor the associates (B) / was aware of the update. (C) / No error (D)'", ["A", "B", "C", "D"], "C", "With 'neither...nor', the verb agrees with the closer plural noun 'associates' -> 'were aware'.", "Pakkathula 'associates' plural -> 'were'."),
    ("verbal", "Error Identification", "hard", "mcq", "Find the error: 'Scarcely had he reached (A) / the office than (B) / the client called. (C) / No error (D)'", ["A", "B", "C", "D"], "B", "'Scarcely/Hardly' pairs with 'when', not 'than'.", "'Scarcely/Hardly' pair 'when', 'than' illa!"),

    ("verbal", "Sentence Correction", "easy", "mcq", "Choose the best correction: 'Please revert back to me with your resume.'", ["Please revert to me with your resume.", "Please reply to me with your resume.", "Please return back your resume.", "Both A and B are acceptable, B is most natural."], "Both A and B are acceptable, B is most natural.", "Remove redundant 'back'; 'reply' or 'get back to me' is clearest.", "'Back' remove pannunga."),
    ("verbal", "Sentence Correction", "medium", "mcq", "Choose the correct sentence:", ["He is senior than me in experience.", "He is senior to me in experience.", "He is more senior than me.", "He is senior from me."], "He is senior to me in experience.", "Adjectives ending in -ior (senior, junior, superior) take 'to', not 'than'.", "'Senior/Junior/Prior' pakkathula 'to' varanum, 'than' illa!"),

    ("verbal", "Sentence Completion", "medium", "mcq", "Complete logically: 'Even though the caller was upset, the executive ____.'", ["disconnected immediately", "spoke calmly and resolved the issue", "argued back loudly", "ignored the ticket"], "spoke calmly and resolved the issue", "'Even though' sets up a positive contrast.", "Contrast logic -> calm resolution."),

    ("verbal", "Reading Comprehension", "medium", "mcq", "Passage: 'First Call Resolution (FCR) reduces repeat calls and raises customer trust. Agents achieve high FCR by listening carefully, verifying account history, and confirming that the user understands the final solution.' According to the passage, what is ONE key habit for high FCR?", ["Speaking as quickly as possible", "Confirming the user understands the final solution", "Skipping account history", "Encouraging repeat calls"], "Confirming the user understands the final solution", "Directly stated in the second sentence.", "Passage-la direct-aa sonna point."),
    ("verbal", "Reading Comprehension", "hard", "mcq", "Passage: 'Healthcare AR teams prioritize older high-dollar claims first so clinics avoid crossing payer timely-filing deadlines.' Why are older claims prioritized?", ["They are easier to delete", "To prevent missing insurance submission deadlines", "Because patients prefer old bills", "To increase hold time"], "To prevent missing insurance submission deadlines", "Crossing timely-filing deadlines causes permanent claim write-offs.", "Deadline cross aana panam pogum, adhanala priority."),

    ("verbal", "Para Jumbles", "medium", "mcq", "Arrange P-Q-R-S to form a coherent paragraph:\nP: First, greet the caller warmly.\nQ: Finally, confirm resolution and thank them.\nR: Every support call follows a simple flow.\nS: Next, listen carefully and offer a clear fix.", ["R-P-S-Q", "P-S-Q-R", "R-S-P-Q", "Q-P-S-R"], "R-P-S-Q", "Topic sentence R introduces the flow, followed by First (P), Next (S), Finally (Q).", "Intro (R) -> First (P) -> Next (S) -> Finally (Q)."),

    ("verbal", "One-Word Substitution", "easy", "mcq", "A person who speaks two languages fluently:", ["Monolingual", "Bilingual", "Multitasker", "Auditor"], "Bilingual", "'Bi-' means two; 'lingual' relates to language.", "2 languages = Bilingual."),
    ("verbal", "One-Word Substitution", "medium", "mcq", "Understanding and sharing another person's feelings:", ["Apathy", "Empathy", "Arrogance", "Redundancy"], "Empathy", "Empathy is crucial in Voice & Customer Support.", "Mathavanga feeling-a purinjukkarathu = Empathy."),

    ("verbal", "Idioms and Phrases", "easy", "mcq", "What does 'go the extra mile' mean?", ["Walk to office daily", "Put in extra effort to help or succeed", "Arrive late", "Skip steps"], "Put in extra effort to help or succeed", "Common interview/CSAT phrase for exceeding expectations.", "Expectation-a vida konjam extra care eduppathu."),
    ("verbal", "Idioms and Phrases", "medium", "mcq", "What does 'on the same page' mean?", ["Reading a book together", "Having a shared understanding", "Using the same laptop", "Writing an email"], "Having a shared understanding", "Means everyone agrees on or understands the plan.", "Ellarum orey purithal-la iruppathu."),

    # --- QUANTITATIVE APTITUDE (8 topics) ---
    ("quant", "Percentages", "easy", "mcq", "A candidate scored 36 out of 45 in an aptitude test. What is the percentage?", ["75%", "80%", "82%", "85%"], "80%", "(36 / 45) * 100 = (4 / 5) * 100 = 80%.", "36/45 = 4/5 = 80%."),
    ("quant", "Percentages", "medium", "mcq", "A team resolved 250 tickets on Monday and 300 tickets on Tuesday. What is the percentage increase?", ["15%", "20%", "25%", "50%"], "20%", "Increase = 50. (50 / 250) * 100 = 20%.", "Increase 50 / Base 250 = 20%."),
    ("quant", "Percentages", "hard", "mcq", "An employee's salary increases by 20% and then decreases by 10%. What is the net percentage change?", ["+10%", "+8%", "+12%", "-8%"], "+8%", "Let base = 100 -> 120 -> 120 * 0.9 = 108 -> +8%.", "100 -> 120 -> minus 12 = 108 (+8%)."),

    ("quant", "Ratios", "easy", "mcq", "In a support floor, the ratio of Voice to Non-Voice agents is 3:2. If there are 45 Voice agents, how many Non-Voice agents are there?", ["20", "25", "30", "35"], "30", "3 parts = 45 -> 1 part = 15 -> 2 parts = 30.", "3 part = 45 na, 1 part = 15, so 2 part = 30."),
    ("quant", "Ratios", "medium", "mcq", "Divide Rs. 4,500 between A and B in the ratio 4:5. What is B's share?", ["Rs. 2,000", "Rs. 2,250", "Rs. 2,500", "Rs. 3,000"], "Rs. 2,500", "Total parts = 9 -> 1 part = 500 -> B = 5 * 500 = 2,500.", "4+5=9 parts; 4500/9=500; B=5*500."),

    ("quant", "Averages", "easy", "mcq", "An agent handled 42, 48, 50, 44, and 56 calls over 5 days. What is the daily average?", ["46", "48", "50", "52"], "48", "Sum = 240; 240 / 5 = 48.", "Total 240 / 5 days = 48."),
    ("quant", "Averages", "medium", "mcq", "The average WPM of 4 typing tests is 36. What WPM must you score on the 5th test to raise the average to 38?", ["42", "44", "46", "48"], "46", "Total needed for 5 tests = 5 * 38 = 190. Current sum = 4 * 36 = 144. 190 - 144 = 46.", "5*38=190; 4*36=144; diff=46."),

    ("quant", "Profit and Loss", "easy", "mcq", "A headset bought for Rs. 1,200 is sold for Rs. 1,500. Find the profit percentage.", ["20%", "25%", "30%", "15%"], "25%", "Profit = 300. (300 / 1200) * 100 = 25%.", "Profit 300 / Cost 1200 = 1/4 = 25%."),
    ("quant", "Profit and Loss", "medium", "mcq", "A shopkeeper marks a laptop 20% above cost price and gives a 10% discount. What is the profit %?", ["10%", "8%", "12%", "6%"], "8%", "CP = 100 -> MP = 120 -> SP = 120 * 0.9 = 108 -> 8% profit.", "100 -> 120 -> 10% off (12) = 108."),

    ("quant", "Time and Work", "easy", "mcq", "A can finish data entry in 10 hours and B in 15 hours. Working together, how long will they take?", ["5 hours", "6 hours", "7.5 hours", "12.5 hours"], "6 hours", "Combined rate = 1/10 + 1/15 = 5/30 = 1/6 -> 6 hours.", "1/10 + 1/15 = 1/6 -> 6 hours."),
    ("quant", "Time and Work", "medium", "mcq", "6 agents clear 180 claims in 3 hours. At the same rate, how many claims will 4 agents clear in 5 hours?", ["160", "180", "200", "240"], "200", "Rate per agent-hour = 180 / (6 * 3) = 10 claims. 4 * 5 * 10 = 200.", "Oru agent 1 hr-ku 10 claims. 4*5*10 = 200."),

    ("quant", "Time and Distance", "easy", "mcq", "You travel 24 km to an interview venue at 36 km/h. How many minutes does the trip take?", ["30 min", "40 min", "45 min", "50 min"], "40 min", "Time = 24 / 36 = 2/3 hour = 40 minutes.", "24/36 hour = 2/3 * 60 = 40 mins."),
    ("quant", "Time and Distance", "medium", "mcq", "A bus travels 120 km at 40 km/h and returns the same distance at 60 km/h. Find the average speed.", ["48 km/h", "50 km/h", "52 km/h", "45 km/h"], "48 km/h", "Average speed = 2ab/(a+b) = 2*40*60 / 100 = 48 km/h.", "Equal distance average speed = 2ab/(a+b)."),

    ("quant", "Simple Interest", "easy", "mcq", "Find the simple interest on Rs. 10,000 at 8% per annum for 3 years.", ["Rs. 1,600", "Rs. 2,400", "Rs. 2,000", "Rs. 3,200"], "Rs. 2,400", "SI = (P * R * T) / 100 = (10000 * 8 * 3) / 100 = 2,400.", "PRT/100 = 2,400."),

    ("quant", "Basic Arithmetic", "easy", "mcq", "Solve: 18 * 15 - 70 / 5", ["256", "40", "266", "246"], "256", "BODMAS: 18*15 = 270, 70/5 = 14, 270 - 14 = 256.", "Division & Multiplication first (BODMAS)."),

    # --- LOGICAL REASONING (7 topics) ---
    ("logical", "Number Series", "easy", "mcq", "Find the next number: 5, 11, 17, 23, 29, ____", ["33", "35", "36", "37"], "35", "Each term increases by +6.", "+6 add aaguthu."),
    ("logical", "Number Series", "medium", "mcq", "Find the next number: 2, 6, 12, 20, 30, ____", ["40", "42", "44", "36"], "42", "Differences are +4, +6, +8, +10, so next is +12 -> 30 + 12 = 42.", "Diff +4, +6, +8, +10, +12."),

    ("logical", "Alphabet Series", "easy", "mcq", "Find the next term: B, D, G, K, P, ____", ["U", "V", "W", "T"], "V", "Gaps: +2, +3, +4, +5, so +6 from P(16) -> 22 = V.", "+2, +3, +4, +5, +6."),
    ("logical", "Alphabet Series", "medium", "mcq", "Find the next pair: AZ, BY, CX, DW, ____", ["EU", "EV", "FU", "EW"], "EV", "First letter goes forward (A..E), second goes backward (Z..V).", "Front +1, Back -1."),

    ("logical", "Coding and Decoding", "easy", "mcq", "If WORK is coded as XPSL, how is CALL coded?", ["DBMM", "CBMM", "DBLL", "ECNN"], "DBMM", "Each letter shifts +1 forward (C->D, A->B, L->M, L->M).", "Ella letter-um +1 forward."),
    ("logical", "Coding and Decoding", "medium", "mcq", "If TEAM = 20+5+1+13 = 39, what is GOAL?", ["32", "33", "34", "35"], "35", "G(7) + O(15) + A(1) + L(12) = 35.", "Alphabet position values add pannunga: 7+15+1+12 = 35."),

    ("logical", "Directions", "easy", "mcq", "Ravi walks 4 km North, turns right and walks 3 km East. How far is he from the starting point?", ["5 km", "6 km", "7 km", "1 km"], "5 km", "Right triangle 3-4-5: sqrt(4^2 + 3^2) = 5 km.", "Pythagoras 3, 4 -> 5 km."),
    ("logical", "Directions", "medium", "mcq", "Facing West, Meena turns 90 degrees clockwise, then 180 degrees. Which direction is she facing now?", ["North", "South", "East", "West"], "South", "West + 90° clockwise = North. North + 180° = South.", "West -> North -> South."),

    ("logical", "Blood Relations", "easy", "mcq", "Pointing to a photo, Karthik says, 'He is the only son of my grandfather's only son.' How is the person related to Karthik?", ["Brother", "Himself (Karthik)", "Uncle", "Cousin"], "Himself (Karthik)", "Grandfather's only son = Karthik's father; father's only son = Karthik himself.", "Thatha-oda ore magan = Appa; Appa-oda ore magan = Karthik."),
    ("logical", "Blood Relations", "medium", "mcq", "A is B's sister. C is B's mother. D is C's father. How is A related to D?", ["Daughter", "Granddaughter", "Niece", "Sister"], "Granddaughter", "D is the father of A's mother (C), so A is D's granddaughter.", "Amma-oda appa (Thatha) -> A is Granddaughter."),

    ("logical", "Analogy", "easy", "mcq", "Doctor : Hospital :: Teacher : ____", ["Patient", "School", "Book", "Exam"], "School", "A doctor works in a hospital; a teacher works in a school.", "Workplace relation."),
    ("logical", "Analogy", "medium", "mcq", "Claim : Insurance :: Ticket : ____", ["Cinema", "Helpdesk", "Bus", "Paper"], "Helpdesk", "In operations, a Claim is processed by Insurance just as a Support Ticket is resolved by a Helpdesk.", "Support domain analogy."),

    ("logical", "Odd One Out", "easy", "mcq", "Find the odd one out: Mouse, Keyboard, Monitor, Chrome", ["Mouse", "Keyboard", "Monitor", "Chrome"], "Chrome", "Mouse, Keyboard, and Monitor are hardware; Chrome is software.", "3 hardware, 1 software (Chrome)."),
    ("logical", "Odd One Out", "medium", "mcq", "Find the odd one out: 16, 25, 36, 48, 64", ["16", "25", "48", "64"], "48", "All except 48 are perfect squares (4^2, 5^2, 6^2, 8^2).", "48 thavira mathathellam square numbers."),
]
