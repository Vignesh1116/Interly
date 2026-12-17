"""Structured English Grammar Course (22 Topics) with Tanglish explanations & 10+ practice questions each."""

GRAMMAR_TOPICS = [
    {
        "slug": "parts-of-speech",
        "title": "Parts of Speech (Overview)",
        "level": "beginner",
        "tanglish_explanation": (
            "English-la ella words-um 8 main groups-la varum: Noun (peru), Pronoun (badhil peru), Verb (seyal), "
            "Adjective (noun-a describe pannum), Adverb (verb-a describe pannum), Preposition (edam/neram link), "
            "Conjunction (join pannum), Interjection (feeling word). Oru word sentence-la enna vela seiyuthu nu therinjukitta grammar romba easy."
        ),
        "english_rule": "Every word in an English sentence performs a grammatical function classified into one of the 8 parts of speech.",
        "examples": [
            {"correct": "She speaks clearly during interviews.", "incorrect": "She speaks clear during interviews.", "why": "'Clearly' is an adverb modifying the verb 'speaks', whereas 'clear' is an adjective."}
        ],
        "questions": [
            ("Identify the part of speech of 'quickly' in: 'He responded quickly to the customer.'", ["Noun", "Verb", "Adverb", "Adjective"], "Adverb", "'Quickly' describes how he responded (the verb).", "Verb-a describe panna adhu adverb."),
            ("Identify the part of speech of 'honesty' in: 'Honesty builds trust at work.'", ["Noun", "Adjective", "Verb", "Pronoun"], "Noun", "'Honesty' is an abstract noun acting as the subject.", "Oru gunam / concept peru abstract noun."),
            ("In 'The polite agent helped me', what is 'polite'?", ["Adverb", "Noun", "Adjective", "Conjunction"], "Adjective", "'Polite' describes the noun 'agent'.", "Noun-ku munnaadi vandhu adha describe pannuthu."),
            ("Which word is a conjunction in: 'I prepared well, so I felt confident.'?", ["well", "so", "felt", "confident"], "so", "'So' connects two clauses.", "Rendu sentences-a join panna conjunction."),
            ("In 'She placed the file on the desk', 'on' is a:", ["Preposition", "Pronoun", "Verb", "Adjective"], "Preposition", "'On' shows the position relationship between 'file' and 'desk'.", "Edam kaattura word preposition."),
            ("Which sentence uses an adverb correctly?", ["He explained the issue calm.", "He explained the issue calmly.", "He calmly is explaining.", "Calm he explained."], "He explained the issue calmly.", "Adverbs (-ly) modify verbs like 'explained'.", "Verb 'explained'-ku adverb 'calmly' varanum."),
            ("In 'They completed the task themselves', 'They' is a:", ["Noun", "Pronoun", "Adverb", "Verb"], "Pronoun", "'They' replaces specific names of people.", "Peru-ku badhila varum word pronoun."),
            ("Identify the verb in: 'Clear communication prevents errors.'", ["Clear", "communication", "prevents", "errors"], "prevents", "'Prevents' expresses the action.", "Seyal kaattura word verb."),
            ("Which word is an adjective in: 'We received an urgent email.'?", ["received", "urgent", "email", "an"], "urgent", "'Urgent' modifies the noun 'email'.", "Email eppadi irukku? Urgent — so adhu adjective."),
            ("In 'Wow! That was a great presentation', 'Wow' is an:", ["Interjection", "Adverb", "Preposition", "Conjunction"], "Interjection", "'Wow' expresses sudden emotion.", "Sudden feeling word interjection."),
        ],
    },
    {
        "slug": "nouns-pronouns-verbs-adj-adv",
        "title": "Nouns, Pronouns, Verbs, Adjectives & Adverbs",
        "level": "beginner",
        "tanglish_explanation": (
            "Noun = Person/Place/Thing/Idea (Vignesh, Chennai, confidence). Pronoun = I, you, he, she, it, we, they. "
            "Verb = Action or state (speak, is, work). Adjective = Noun-a describe pannum (good speaker). "
            "Adverb = Verb or adjective-a describe pannum (speaks fluently, very good)."
        ),
        "english_rule": "Use adjectives to modify nouns/pronouns and adverbs to modify verbs, adjectives, or other adverbs.",
        "examples": [
            {"correct": "She is a confident speaker and speaks fluently.", "incorrect": "She is a confidently speaker and speaks fluent.", "why": "'Speaker' (noun) needs adjective 'confident'; 'speaks' (verb) needs adverb 'fluently'."}
        ],
        "questions": [
            ("Choose the correct word: 'The manager gave us ____ feedback.'", ["helpful", "helpfully", "helpfulness", "helping"], "helpful", "'Feedback' is a noun, so it takes the adjective 'helpful'.", "Feedback uncountable noun; adha describe panna adjective venum."),
            ("Choose the correct word: 'Please listen ____ to the caller.'", ["careful", "carefully", "caring", "care"], "carefully", "Adverb 'carefully' modifies the verb 'listen'.", "Epdi listen pannanum? Carefully (adverb)."),
            ("Which sentence uses a pronoun correctly?", ["Me and Ravi attended the drive.", "Ravi and I attended the drive.", "Ravi and me went there.", "Myself attended the drive."], "Ravi and I attended the drive.", "Use subject pronoun 'I' in subject position.", "Subject edathula 'I' varanum, 'me' or 'myself' illa."),
            ("Which word is an uncountable noun?", ["Resume", "Interview", "Information", "Candidate"], "Information", "'Information' never takes '-s' in English.", "'Informations' nu solla koodathu."),
            ("Choose the correct sentence:", ["He works very hard.", "He works very hardly.", "He is hardly worker.", "He work hard."], "He works very hard.", "'Hard' is both an adjective and an adverb meaning 'with effort'; 'hardly' means 'almost never'.", "'Hardly' na 'romba kammi/almost illa'; effort-ku 'hard' than."),
            ("Identify the adjective: 'Customers appreciate prompt replies.'", ["Customers", "appreciate", "prompt", "replies"], "prompt", "'Prompt' describes the noun 'replies'.", "Replies eppadi irukku? Prompt (fast)."),
            ("Choose the correct pronoun: 'Every candidate must bring ____ ID card.'", ["their", "his or her", "them", "they"], "his or her", "With singular 'Every candidate', formal grammar uses 'his or her' (though 'their' is common in informal speech).", "Formal exam grammar-la 'every' singular."),
            ("Which is an action verb?", ["is", "seems", "resolves", "becomes"], "resolves", "'Resolves' shows a concrete action.", "'Resolves' oru action verb."),
            ("Choose the correct option: 'The training session was ____ informative.'", ["real", "really", "reality", "reals"], "really", "Adverb 'really' modifies the adjective 'informative'.", "Adjective 'informative'-a intensify panna adverb 'really'."),
            ("Pick the sentence with correct noun usage:", ["I need some advices.", "I need a piece of advice.", "I have many knowledges.", "We bought new equipments."], "I need a piece of advice.", "'Advice', 'knowledge', and 'equipment' are uncountable.", "Advice uncountable; 'a piece of advice' correct."),
        ],
    },
    {
        "slug": "articles",
        "title": "Articles (A, An, The)",
        "level": "beginner",
        "tanglish_explanation": (
            "'A' consonant sound-ku munnaadi (a book, a university — 'yu' sound!). 'An' vowel sound-ku munnaadi (an email, an hour — 'h' silent!). "
            "'The' specific-aa oru vishayatha sollumbothu use pannanum (the HR manager who interviewed me)."
        ),
        "english_rule": "Use 'a'/'an' based on the initial SOUND (not spelling) of singular countable nouns; use 'the' for specific or already-known nouns.",
        "examples": [
            {"correct": "He waited for an hour at a university campus.", "incorrect": "He waited for a hour at an university campus.", "why": "'Hour' begins with a vowel sound (/aʊər/), while 'university' begins with a consonant 'y' sound (/juː/)."}
        ],
        "questions": [
            ("She sent ____ email to the recruiter.", ["a", "an", "the", "no article"], "an", "'Email' begins with a vowel sound.", "'Email' vowel sound-la start aaguthu."),
            ("Wait for ____ hour before checking the portal.", ["a", "an", "the", "no article"], "an", "'H' is silent in 'hour', giving a vowel sound.", "'Hour'-la H silent, so 'an hour'."),
            ("He is ____ honest candidate.", ["a", "an", "the", "no article"], "an", "'Honest' starts with a vowel sound.", "'Honest' -> 'onest' sound, so 'an'."),
            ("She graduated from ____ university in Coimbatore.", ["a", "an", "the", "no article"], "a", "'University' starts with a 'yu' consonant sound.", "'University' -> 'yu' sound, so 'a university'."),
            ("____ resume you sent yesterday was shortlisted.", ["A", "An", "The", "No article"], "The", "It refers to a specific resume already known to both people.", "Neenga anupina specific resume, so 'The'."),
            ("I want to become ____ AR caller.", ["a", "an", "the", "no article"], "an", "'AR' is pronounced 'ay-ar', starting with a vowel sound.", "'AR' sound 'Ay-Ar' vowel sound, so 'an AR caller'."),
            ("He works in ____ BPO company.", ["a", "an", "the", "no article"], "a", "'BPO' starts with a 'bee' consonant sound.", "'BPO' consonant sound 'B', so 'a BPO'."),
            ("We should speak ____ truth during interviews.", ["a", "an", "the", "no article"], "the", "Standard idiom: 'speak the truth'.", "'Speak the truth' fixed expression."),
            ("____ communication is essential in every office.", ["A", "An", "The", "No article"], "No article", "General uncountable abstract nouns do not take an article.", "General-aa 'communication' sollumbothu article vendaam."),
            ("This is ____ best opportunity for freshers.", ["a", "an", "the", "no article"], "the", "Superlative adjectives like 'best' take 'the'.", "Superlative ('best', 'most') munnaadi eppovum 'the'."),
        ],
    },
    {
        "slug": "prepositions",
        "title": "Prepositions (In, On, At, For, Since, To)",
        "level": "beginner",
        "tanglish_explanation": (
            "Time-ku: 'At' exact time (at 10 AM), 'On' day/date (on Monday, on May 5), 'In' month/year/period (in 2025, in the morning). "
            "Duration-ku 'for' (for 2 hours), starting point-ku 'since' (since Monday). 'Discuss about', 'explain about' nu 'about' podathinga!"
        ),
        "english_rule": "Use 'at' for exact times/points, 'on' for days/dates/surfaces, and 'in' for enclosed spaces, months, and years.",
        "examples": [
            {"correct": "The walk-in interview is on Friday at 9:30 AM in Chennai.", "incorrect": "The walk-in interview is in Friday on 9:30 AM at Chennai.", "why": "Days take 'on', clock times take 'at', and cities take 'in'."}
        ],
        "questions": [
            ("My interview is scheduled ____ Monday morning.", ["in", "on", "at", "by"], "on", "Days of the week use 'on'.", "Day (Monday) vantha 'on'."),
            ("Please reach the venue ____ 9:30 AM.", ["in", "on", "at", "from"], "at", "Exact clock times take 'at'.", "Exact time-ku 'at'."),
            ("I completed my degree ____ 2025.", ["on", "at", "in", "since"], "in", "Years take 'in'.", "Year-ku 'in'."),
            ("She has been practicing English ____ two months.", ["since", "for", "from", "during"], "for", "Use 'for' with a duration of time.", "Total duration (2 months) vantha 'for'."),
            ("He has lived in Madurai ____ 2018.", ["for", "since", "from", "by"], "since", "Use 'since' with a specific starting point.", "Starting point (2018) vantha 'since'."),
            ("Choose the correct sentence:", ["Let us discuss about the salary.", "Let us discuss the salary.", "Let us discuss on the salary.", "Let us discuss for the salary."], "Let us discuss the salary.", "'Discuss' does not take 'about'.", "'Discuss' pakkathula 'about' poda koodathu."),
            ("The documents are ____ the folder.", ["on", "at", "in", "to"], "in", "Use 'in' for inside an enclosed container.", "Ulla iruntha 'in'."),
            ("I look forward ____ hearing from you.", ["for", "to", "at", "on"], "to", "The phrase is 'look forward to + gerund (-ing)'.", "'Look forward to' fixed phrase."),
            ("She is good ____ explaining technical steps.", ["in", "at", "on", "with"], "at", "Use 'good at' for skills and abilities.", "Skill pathi sollumbothu 'good at'."),
            ("He traveled to Bengaluru ____ bus.", ["in", "on", "by", "with"], "by", "Means of transport without an article uses 'by' (by bus, by train).", "Transport mode-ku 'by bus'."),
        ],
    },
    {
        "slug": "conjunctions",
        "title": "Conjunctions (And, But, Because, So, Although)",
        "level": "beginner",
        "tanglish_explanation": (
            "Rendu chinna sentences-a serthu natural-aa pesa conjunctions venum: "
            "'And' (add panna), 'But' (opposite point), 'Because' (kaaranam), 'So' (result), 'Although' (irunthalum — 'although... but' rendu serthu podathinga!)."
        ),
        "english_rule": "Conjunctions link words or clauses logically; never use both 'although' and 'but' in the same sentence.",
        "examples": [
            {"correct": "Although I was nervous, I answered clearly.", "incorrect": "Although I was nervous, but I answered clearly.", "why": "'Although' already introduces the contrast, so adding 'but' is redundant."}
        ],
        "questions": [
            ("I practiced daily ____ I wanted to speak fluently.", ["but", "because", "so", "or"], "because", "'Because' introduces the reason.", "Kaaranam sollumbothu 'because'."),
            ("He was tired, ____ he completed his mock test.", ["because", "yet", "so", "and"], "yet", "'Yet' (or 'but') shows contrast.", "Tired-aa irunthalum mudicharu -> 'yet'."),
            ("Choose the correct sentence:", ["Although it rained, but I reached on time.", "Although it rained, I reached on time.", "Because it rained, so I was late.", "Since I studied, therefore I passed."], "Although it rained, I reached on time.", "Never pair 'although' with 'but' or 'because' with 'so'.", "'Although' kooda 'but' poda koodathu."),
            ("Would you prefer a voice process ____ a non-voice role?", ["and", "or", "but", "so"], "or", "'Or' presents a choice.", "Choice kodukkumbothu 'or'."),
            ("I improved my typing speed, ____ I cleared the skill round.", ["so", "because", "although", "unless"], "so", "'So' shows the result.", "Result sollumbothu 'so'."),
            ("You will not improve ____ you practice speaking daily.", ["if", "unless", "because", "and"], "unless", "'Unless' means 'if not'.", "Practice pannalana -> 'unless'."),
            ("Not only is she polite, ____ she is also a quick learner.", ["and", "but", "so", "or"], "but", "Correlative pair: 'not only ... but also'.", "'Not only' pair 'but also'."),
            ("Wait here ____ the HR calls your name.", ["until", "because", "but", "although"], "until", "'Until' means up to that point in time.", "Adhu nadakkura varaikum -> 'until'."),
            ("Both Arjun ____ Karthik attended the walk-in.", ["or", "and", "but", "nor"], "and", "Correlative pair: 'both ... and'.", "'Both' kooda eppovum 'and'."),
            ("____ he is a fresher, he handles calls professionally.", ["Because", "Even though", "So", "Therefore"], "Even though", "'Even though' expresses contrast.", "Fresher-aa irunthalum -> 'Even though'."),
        ],
    },
    {
        "slug": "is-am-are",
        "title": "Is / Am / Are (Present State)",
        "level": "beginner",
        "tanglish_explanation": (
            "Ippo irukira nilamai (state/identity/feeling) solla Is/Am/Are use pannanum: I + am, He/She/It/Singular + is, You/We/They/Plural + are. "
            "Important rule: Action illaatha edathula (I am ready, She is confident) verb-ku 'ing' theva illa!"
        ),
        "english_rule": "Use 'am' with I, 'is' with singular third-person subjects, and 'are' with you/we/they/plural nouns.",
        "examples": [
            {"correct": "My friends and I are ready for the walk-in.", "incorrect": "My friends and I am ready for the walk-in.", "why": "Compound subject 'My friends and I' is plural (= we), so use 'are'."}
        ],
        "questions": [
            ("I ____ confident about my communication skills.", ["is", "am", "are", "be"], "am", "'I' always takes 'am' in present tense.", "'I' kooda 'am'."),
            ("The candidates ____ waiting in the lobby.", ["is", "am", "are", "was"], "are", "'Candidates' is plural, so use 'are'.", "Plural 'candidates' -> 'are'."),
            ("My hometown ____ famous for handloom textiles.", ["am", "is", "are", "were"], "is", "'My hometown' is singular, so use 'is'.", "Singular place -> 'is'."),
            ("____ you comfortable with rotational shifts?", ["Is", "Am", "Are", "Do"], "Are", "'You' takes 'are' before an adjective ('comfortable').", "'You' kooda 'Are'."),
            ("Both my strengths ____ patience and adaptability.", ["is", "am", "are", "has"], "are", "'Both my strengths' is plural.", "Rendu strengths -> 'are'."),
            ("Every detail on the claim form ____ important.", ["is", "are", "am", "were"], "is", "'Every detail' is singular.", "'Every' vanthale singular 'is'."),
            ("There ____ two walk-in interviews this week.", ["is", "are", "am", "was"], "are", "The real subject 'two walk-in interviews' is plural.", "'Two interviews' plural -> 'are'."),
            ("Here ____ the updated resume you requested.", ["is", "are", "am", "were"], "is", "'The updated resume' is singular.", "Singular 'resume' -> 'is'."),
            ("Neither Rahul nor his friends ____ late today.", ["is", "are", "am", "was"], "are", "With 'neither...nor', the verb agrees with the closer subject ('friends' -> plural).", "Pakkathula irukira 'friends' plural, so 'are'."),
            ("Why ____ the customer upset?", ["are", "is", "am", "do"], "is", "'The customer' is singular.", "Oru customer -> 'is'."),
        ],
    },
    {
        "slug": "was-were",
        "title": "Was / Were (Past State)",
        "level": "beginner",
        "tanglish_explanation": (
            "Munnaadi / nethu nadantha state solla Was/Were: I/He/She/It/Singular -> 'was'. You/We/They/Plural -> 'were'. "
            "Careful: 'You was' nu eppovume solla koodathu — singular person-aa irunthalum 'You were' than!"
        ),
        "english_rule": "Use 'was' for I/he/she/it/singular nouns, and 'were' for you/we/they/plural nouns in past tense.",
        "examples": [
            {"correct": "You were very calm during the mock interview.", "incorrect": "You was very calm during the mock interview.", "why": "'You' always takes 'were' in the past tense, even when speaking to one person."}
        ],
        "questions": [
            ("Yesterday's aptitude test ____ moderately difficult.", ["was", "were", "is", "are"], "was", "'Test' is singular past.", "Nethu nadantha oru test -> 'was'."),
            ("We ____ happy with our typing progress.", ["was", "were", "is", "am"], "were", "'We' takes 'were'.", "'We' kooda 'were'."),
            ("____ you present at the placement seminar?", ["Was", "Were", "Did", "Are"], "Were", "'You' takes 'were'.", "'You' kooda 'Were'."),
            ("I ____ nervous at first, but then I felt fine.", ["were", "was", "am", "is"], "was", "'I' takes 'was' in simple past.", "'I' kooda 'was'."),
            ("The questions asked by the panel ____ practical.", ["was", "were", "is", "has"], "were", "'The questions' is plural.", "Plural 'questions' -> 'were'."),
            ("There ____ a long queue outside the HR room.", ["were", "was", "are", "is"], "was", "'A long queue' is singular.", "Oru queue -> 'was'."),
            ("If I ____ the team lead, I would motivate everyone.", ["was", "were", "am", "is"], "were", "Hypothetical/imaginary 'if' clauses use 'were' for all subjects.", "Imaginary condition ('If I were...')."),
            ("Neither of the answers ____ completely accurate.", ["were", "was", "are", "have"], "was", "'Neither of + plural noun' takes a singular verb in formal English.", "'Neither of' formal-aa singular 'was'."),
            ("Where ____ the training conducted last month?", ["were", "was", "did", "are"], "was", "'The training' is singular.", "Singular 'training' -> 'was'."),
            ("They ____ late because the train stopped.", ["was", "were", "is", "did"], "were", "'They' takes 'were'.", "'They' kooda 'were'."),
        ],
    },
    {
        "slug": "has-have-had",
        "title": "Has / Have / Had",
        "level": "beginner",
        "tanglish_explanation": (
            "Possession (irukku) or Present Perfect-ku: I/You/We/They/Plural -> 'have'. He/She/It/Singular -> 'has'. "
            "Past possession or Past Perfect-ku ellathukume 'had'. Mistake alert: 'I am having a degree' vendaam, 'I have a degree'!"
        ),
        "english_rule": "Use 'has' with singular third-person subjects, 'have' with I/you/we/they, and 'had' for past tense.",
        "examples": [
            {"correct": "She has strong communication skills, and I have good typing speed.", "incorrect": "She have strong communication skills, and I am having good typing speed.", "why": "Third-person singular 'she' requires 'has', and stative possession uses 'have', not 'am having'."}
        ],
        "questions": [
            ("He ____ completed two mock interviews this week.", ["have", "has", "is", "was"], "has", "'He' takes 'has' in present perfect.", "He -> 'has'."),
            ("I ____ a bachelor's degree in Commerce.", ["am having", "has", "have", "having"], "have", "Use 'have' for qualifications and possession.", "'I am having' vendaam, 'I have'."),
            ("They ____ already submitted their documents.", ["has", "have", "was", "are"], "have", "'They' takes 'have'.", "They -> 'have'."),
            ("Last year, our college ____ a campus recruitment drive.", ["has", "have", "had", "having"], "had", "Last year indicates past time, so use 'had'.", "Past time ('Last year') -> 'had'."),
            ("Does she ____ any prior BPO experience?", ["has", "have", "had", "having"], "have", "After 'does', always use the base form 'have'!", "'Does' vanthale 'has' illa, base form 'have'!"),
            ("Each learner ____ an individual dashboard.", ["have", "has", "are", "were"], "has", "'Each learner' is singular.", "'Each' singular -> 'has'."),
            ("We didn't ____ enough time to revise the last section.", ["had", "has", "have", "having"], "have", "After 'didn't', always use base verb 'have'.", "'Didn't' vanthale base verb 'have'."),
            ("My friend and I ____ attended three walk-ins so far.", ["has", "have", "is", "was"], "have", "Plural subject takes 'have'.", "Rendu peru -> 'have'."),
            ("By 5 PM yesterday, the HR team ____ interviewed 40 people.", ["has", "have", "had", "was"], "had", "Completed action before a past time uses past perfect 'had'.", "Past-la oru time-ku munnaadi mudinjathu -> 'had'."),
            ("Nobody ____ called me yet regarding the result.", ["have", "has", "are", "were"], "has", "'Nobody' is a singular indefinite pronoun.", "'Nobody/Everyone/Someone' singular -> 'has'."),
        ],
    },
    {
        "slug": "do-does-did",
        "title": "Do / Does / Did",
        "level": "beginner",
        "tanglish_explanation": (
            "Question kekkavum negative sollaavum Do/Does/Did helper verbs romba mukkiyam! "
            "Present: I/You/We/They -> Do / Don't. He/She/It -> Does / Doesn't. Past: Ellathukum Did / Didn't. "
            "Golden Rule: Do/Does/Did vanthale main verb BASE FORM (V1)-la than varanum ('Did you go?', 'She doesn't know')."
        ),
        "english_rule": "After auxiliary 'do', 'does', or 'did', always use the base form (V1) of the main verb with no '-s' or '-ed'.",
        "examples": [
            {"correct": "Did you attend the interview? Yes, but I didn't see the HR.", "incorrect": "Did you attended the interview? Yes, but I didn't saw the HR.", "why": "Past tense is already carried by 'did/didn't', so the main verb must stay 'attend' / 'see'."}
        ],
        "questions": [
            ("____ she speak Tamil and English fluently?", ["Do", "Does", "Is", "Has"], "Does", "'She' is third-person singular in present simple.", "She -> 'Does'."),
            ("I ____ not understand the question clearly.", ["does", "do", "am", "is"], "do", "'I' takes 'do' with a base verb ('understand').", "Verb 'understand' irukirathala 'do not', 'am not' illa."),
            ("He didn't ____ to the office yesterday.", ["went", "goes", "go", "going"], "go", "After 'didn't', use base verb 'go'.", "'Didn't' pakkathula V1 'go'."),
            ("Does he ____ how to use Excel?", ["knows", "knew", "know", "knowing"], "know", "After 'Does', never add '-s' to the main verb.", "'Does' irukirathala 'knows' illa, 'know'."),
            ("Where ____ you complete your internship?", ["do", "does", "did", "were"], "did", "Completed past action uses 'did' + base verb 'complete'.", "Past event-ku 'did'."),
            ("Why ____ customers complain about wait times?", ["does", "do", "is", "are"], "do", "'Customers' is plural, so use 'do'.", "Plural 'customers' -> 'do'."),
            ("She ____ like night shifts, but she is willing to adapt.", ["don't", "doesn't", "isn't", "didn't"], "doesn't", "'She' in present tense takes 'doesn't'.", "She -> 'doesn't'."),
            ("____ they give you a call letter?", ["Did", "Were", "Was", "Have"], "Did", "With base verb 'give', use 'Did'.", "Base verb 'give' irukirathala 'Did'."),
            ("We ____ our best during the group discussion.", ["did", "done", "does", "doing"], "did", "Here 'did' is the main past-tense verb meaning performed.", "Main verb past tense -> 'did'."),
            ("What ____ 'RCM' stand for in healthcare?", ["do", "does", "is", "are"], "does", "'RCM' is singular, and 'stand' is a base verb.", "Singular 'RCM' + 'stand' -> 'does'."),
        ],
    },
    {
        "slug": "all-tenses",
        "title": "All Important Tenses (Present, Past, Future)",
        "level": "intermediate",
        "tanglish_explanation": (
            "12 tenses-la interview-ku top 6 romba mukkiyam: "
            "1) Simple Present (daily habits: I practice daily), 2) Present Continuous (now: I am speaking), "
            "3) Present Perfect (completed with result now: I have completed my MCA), 4) Simple Past (finished past: I attended yesterday), "
            "5) Past Continuous (ongoing in past: I was preparing), 6) Simple Future (will/going to: I will improve)."
        ),
        "english_rule": "Match the tense to the time signal: habits (simple present), right now (present continuous), past with finished time (simple past), and past-to-present connection (present perfect).",
        "examples": [
            {"correct": "I completed my degree in 2024, and I have been preparing for interviews since January.", "incorrect": "I have completed my degree in 2024, and I am preparing since January.", "why": "Specific past year ('in 2024') takes simple past; 'since January' takes present perfect continuous."}
        ],
        "questions": [
            ("I ____ my graduation in May 2024.", ["have completed", "completed", "complete", "am completing"], "completed", "Finished past time ('in May 2024') uses simple past.", "Specific past month/year ('in May 2024') -> simple past."),
            ("Right now, the candidate ____ the typing test.", ["takes", "took", "is taking", "has taken"], "is taking", "'Right now' signals present continuous.", "'Right now' -> 'is taking'."),
            ("She ____ for the AR Caller role since last Monday.", ["is preparing", "prepares", "has been preparing", "prepared"], "has been preparing", "'Since' + starting time requires present perfect continuous.", "'Since' vantha 'has/have been + -ing'."),
            ("Every day, I ____ aloud for ten minutes.", ["am reading", "read", "was reading", "will reading"], "read", "'Every day' indicates a routine -> simple present.", "Daily habit ('Every day') -> simple present 'read'."),
            ("When the HR called me, I ____ my notes.", ["revised", "was revising", "am revising", "revise"], "was revising", "An ongoing past action interrupted by another past event uses past continuous.", "Oru past action nadanthutu irukkum pothu call vanthuchu -> 'was revising'."),
            ("I ____ you an update as soon as I reach home.", ["send", "sent", "will send", "am sending"], "will send", "Promise/future action uses 'will + base verb'.", "Future promise -> 'will send'."),
            ("Have you ever ____ a customer support role before?", ["work", "worked", "working", "works"], "worked", "'Have you ever + V3' (present perfect).", "'Have' kooda V3 'worked' varanum."),
            ("By the time the session ended, we ____ three mock questions.", ["answered", "have answered", "had answered", "answer"], "had answered", "Action finished before another past action uses past perfect.", "Past event-ku munnaadi mudinjathu -> 'had answered'."),
            ("Water ____ at 100 degrees Celsius.", ["is boiling", "boils", "boiled", "will boil"], "boils", "Universal facts always use simple present.", "General truth -> simple present."),
            ("Next week, my friend and I ____ two walk-in interviews.", ["attended", "have attended", "will attend", "were attending"], "will attend", "'Next week' indicates future.", "'Next week' -> 'will attend'."),
        ],
    },
    {
        "slug": "subject-verb-agreement",
        "title": "Subject-Verb Agreement",
        "level": "intermediate",
        "tanglish_explanation": (
            "Singular subject -> Singular verb (verb ends with -s/-es: She speaks, He works). "
            "Plural subject -> Plural verb (no -s: They speak, Candidates work). "
            "Tricky words: Everyone, Somebody, Each, Neither -> eppovum SINGULAR verb!"
        ),
        "english_rule": "A verb must agree in number with its true subject, ignoring phrases in between like 'along with' or 'of the candidates'.",
        "examples": [
            {"correct": "One of my friends works in a US Healthcare company.", "incorrect": "One of my friends work in a US Healthcare company.", "why": "The subject is 'One' (singular), not 'friends', so the verb must be 'works'."}
        ],
        "questions": [
            ("One of the applicants ____ fluent in Hindi and English.", ["are", "is", "were", "have"], "is", "The subject is 'One' (singular).", "'One of the...' subject 'One' than, so 'is'."),
            ("Everyone in the training room ____ taking notes.", ["are", "is", "were", "have"], "is", "'Everyone' is always singular.", "'Everyone' eppovum singular -> 'is'."),
            ("The quality of these audio recordings ____ excellent.", ["are", "is", "were", "have"], "is", "The head noun is 'quality' (singular), not 'recordings'.", "Subject 'quality' singular -> 'is'."),
            ("My friend, along with his cousins, ____ attending the drive.", ["are", "is", "were", "have"], "is", "Phrases with 'along with' do not make a singular subject plural.", "'Along with' serthalum main subject 'My friend' singular."),
            ("Either the supervisor or the agents ____ responsible.", ["is", "are", "was", "has"], "are", "With 'either...or', match the closer subject ('agents' -> plural).", "Pakkathula irukira 'agents' plural -> 'are'."),
            ("Ten thousand rupees ____ a reasonable starting allowance for travel.", ["are", "is", "were", "have"], "is", "An amount of money treated as a single sum takes a singular verb.", "Total amount single unit -> 'is'."),
            ("Many candidates ____ nervous during their first HR round.", ["feels", "feel", "is feeling", "was feeling"], "feel", "'Many candidates' is plural, so no '-s' on the verb.", "Plural 'candidates' -> 'feel'."),
            ("Mathematics and reasoning ____ part of most aptitude tests.", ["is", "are", "was", "has"], "are", "Two distinct subjects joined by 'and' take 'are'.", "Rendu topics -> 'are'."),
            ("Each of the 7 daily modules ____ practical speaking tasks.", ["include", "includes", "are including", "were including"], "includes", "'Each' is singular, so the verb takes '-s'.", "'Each of...' singular -> 'includes'."),
            ("There ____ several ways to start a polite email.", ["is", "are", "was", "has"], "are", "'Several ways' is plural.", "Plural 'several ways' -> 'are'."),
        ],
    },
    {
        "slug": "singular-and-plural",
        "title": "Singular and Plural Nouns",
        "level": "beginner",
        "tanglish_explanation": (
            "Regular plurals: -s / -es (interview -> interviews, box -> boxes). Consonant + y -> -ies (company -> companies, query -> queries). "
            "Irregular plurals: person -> people, child -> children, man -> men, woman -> women. "
            "Uncountable words (information, feedback, advice, news, staff) plural-aa maatha koodathu!"
        ),
        "english_rule": "Form regular plurals with -s/-es/-ies, learn irregular forms, and keep uncountable nouns singular.",
        "examples": [
            {"correct": "Many companies ask similar questions and give useful feedback.", "incorrect": "Many companys ask similar question and give useful feedbacks.", "why": "'Company' becomes 'companies', 'many' requires plural 'questions', and 'feedback' is uncountable."}
        ],
        "questions": [
            ("What is the correct plural of 'query'?", ["querys", "queries", "queryes", "query"], "queries", "Consonant + y changes to -ies.", "'y' munnaadi consonant iruntha '-ies'."),
            ("Choose the correct sentence:", ["I received two informations.", "I received two pieces of information.", "I received many informations.", "I got an information."], "I received two pieces of information.", "'Information' is uncountable.", "'Information' plural-aa 's' podakoodathu."),
            ("Several ____ attended the morning briefing.", ["person", "persons", "people", "peoples"], "people", "'People' is the standard plural of 'person'.", "Standard plural 'people'."),
            ("The HR asked about my ____.", ["strength", "strengths", "strengthes", "strength's"], "strengths", "Plural of 'strength' is 'strengths'.", "Simple '-s' plural."),
            ("The ____ in our office are very supportive.", ["staffs", "staff", "staffes", "a staff"], "staff", "'Staff' as a group noun does not take '-s' in standard Indian/UK/US usage here.", "'Staff' collective noun -> 'staffs' vendaam."),
            ("All the ____ in the team completed their targets.", ["woman", "womans", "women", "womens"], "women", "Irregular plural of 'woman' is 'women'.", "Irregular plural: woman -> women."),
            ("Please check the ____ of both branches.", ["address", "addresss", "addresses", "address's"], "addresses", "Words ending in -s/-ss take -es.", "'-ss' mudinjal '-es' add pannanum."),
            ("Good ____ is hard to ignore.", ["news", "newses", "a news", "many news"], "news", "'News' looks plural but is singular uncountable.", "'News' eppovum singular!"),
            ("How many ____ did you attend this month?", ["interview", "interviews", "interviewes", "interviewing"], "interviews", "'How many' requires a plural countable noun.", "'How many' pakkathula plural noun."),
            ("One of my ____ helped me practice.", ["colleague", "colleagues", "colleague's", "colleages"], "colleagues", "'One of my' is always followed by a plural noun.", "'One of my' pakkathula plural 'colleagues'."),
        ],
    },
    {
        "slug": "helping-verbs",
        "title": "Helping Verbs (Be, Do, Have)",
        "level": "beginner",
        "tanglish_explanation": (
            "Helping verbs (Auxiliary verbs) 3 families: BE (am/is/are/was/were), DO (do/does/did), HAVE (have/has/had). "
            "BE -> continuous/passive-ku. DO -> questions/negatives-ku. HAVE -> perfect tenses-ku. "
            "Mix pannathinga: 'I am didn't go' nu solla koodathu!"
        ),
        "english_rule": "Auxiliary verbs combine with specific main-verb forms: BE + V-ing/V3, DO + V1, HAVE + V3.",
        "examples": [
            {"correct": "Are you practicing today? Yes, I have practiced twice.", "incorrect": "Do you practicing today? Yes, I am practiced twice.", "why": "Continuous '-ing' requires BE ('Are'), and active perfect requires HAVE ('have practiced')."}
        ],
        "questions": [
            ("____ you working on your self-introduction now?", ["Do", "Are", "Have", "Did"], "Are", "With '-ing' verb ('working'), use BE ('Are').", "'-ing' verb iruntha 'Do' illa 'Are'."),
            ("She ____ finished the grammar quiz already.", ["is", "was", "has", "does"], "has", "With active V3 ('finished'), use HAVE ('has').", "Active completed action -> 'has finished'."),
            ("____ they arrive on time yesterday?", ["Were", "Did", "Have", "Are"], "Did", "With base verb 'arrive' in past, use 'Did'.", "Base verb 'arrive' -> 'Did'."),
            ("The email ____ sent to the recruiter an hour ago.", ["has", "did", "was", "were"], "was", "Passive voice in past ('was sent') uses BE + V3.", "Email anupapattathu (passive) -> 'was sent'."),
            ("I ____ not seen that question before.", ["am", "did", "have", "do"], "have", "'Seen' is V3, so use 'have' ('have not seen').", "'Seen' (V3) kooda 'have'."),
            ("What ____ you usually do after dinner?", ["are", "do", "have", "is"], "do", "Habitual question with base verb 'do' needs auxiliary 'do'.", "Daily habit-ku 'do you...'."),
            ("He ____ not listening carefully when the call dropped.", ["did", "was", "has", "does"], "was", "Past continuous negative needs 'was not + -ing'.", "'-ing' irukirathala 'was not'."),
            ("____ everyone submitted their registration form?", ["Are", "Have", "Has", "Does"], "Has", "'Everyone' is singular + V3 'submitted' -> 'Has'.", "'Everyone' singular + V3 -> 'Has'."),
            ("Why ____ you look worried?", ["are", "do", "have", "is"], "do", "'Look' is in base form (not 'looking'), so use 'do'.", "'Look' base verb -> 'do you look'."),
            ("They ____ been waiting since 9 AM.", ["are", "were", "have", "did"], "have", "Present perfect continuous uses 'have been + -ing'.", "'Since 9 AM' + 'been waiting' -> 'have'."),
        ],
    },
    {
        "slug": "modal-verbs",
        "title": "Modal Verbs (Can, Could, Should, Must, Would, May)",
        "level": "intermediate",
        "tanglish_explanation": (
            "Polite English pesa modals uyir naadi! 'Can' (ability), 'Could/May' (romba polite request: 'Could you please repeat that?'), "
            "'Should' (advice: 'You should practice'), 'Must' (strict rule), 'Would' (polite preference: 'I would like to...'). "
            "Modal pakkathula 'to' podathinga ('I can to speak' WRONG -> 'I can speak')."
        ),
        "english_rule": "Modal verbs never take '-s' and are always followed directly by the bare base verb (no 'to').",
        "examples": [
            {"correct": "Could you please repeat the question? I would like to answer clearly.", "incorrect": "Could you to repeat the question? I can speaks clearly.", "why": "Modals take a bare infinitive without 'to' or '-s'."}
        ],
        "questions": [
            ("____ you please spell your last name for verification?", ["Must", "Should", "Could", "Shall"], "Could", "'Could you please...' is polite and professional on calls.", "Polite call request -> 'Could you please...'."),
            ("Choose the correct sentence:", ["She can speaks English well.", "She can to speak English well.", "She can speak English well.", "She cans speak English well."], "She can speak English well.", "Modals never add '-s' or 'to'.", "Modal pakkathula plain base verb mattum."),
            ("You ____ carry two copies of your resume to a walk-in.", ["should", "would", "can't", "might not"], "should", "'Should' expresses strong practical advice.", "Nalla advice -> 'should'."),
            ("____ I come in, ma'am?", ["Should", "May", "Must", "Would"], "May", "'May I...' is polite formal permission.", "Room-kulla varalama? -> 'May I come in?'."),
            ("I ____ like to work in a growth-oriented team.", ["can", "must", "would", "should"], "would", "'I would like to...' is polite and professional in interviews.", "Interview preference -> 'I would like to...'."),
            ("Candidates ____ carry a valid government ID for entry.", ["must", "could", "might", "would"], "must", "'Must' indicates a mandatory rule.", "Kandippa thevai (rule) -> 'must'."),
            ("If you practice daily, you ____ speak without hesitation.", ["will be able to", "can to", "must to", "could to"], "will be able to", "Future ability uses 'will be able to' (never 'can to').", "Future ability -> 'will be able to'."),
            ("He ____ be stuck in traffic; let us wait five minutes.", ["might", "must to", "should to", "can't"], "might", "'Might' expresses possibility.", "Chance irukku -> 'might'."),
            ("Agents ____ never argue with an angry customer.", ["should", "must", "can", "may"], "must", "'Must never' states a strict professional boundary.", "Strict rule -> 'must never'."),
            ("____ you mind sharing your screen?", ["Will", "Would", "Can", "Should"], "Would", "'Would you mind + -ing' is a very polite request.", "'Would you mind...' polite phrase."),
        ],
    },
    {
        "slug": "question-formation",
        "title": "Question Formation (Yes/No & Polite Questions)",
        "level": "beginner",
        "tanglish_explanation": (
            "Tamil-la tone maathina question aagidum ('Neenga ready-aa?'), aana English-la word order maathanum! "
            "Helping verb munnaadi varanum: 'You are ready' -> 'Are you ready?'. 'You work here' -> 'Do you work here?'. "
            "Customer calls-la 'Could you tell me...' / 'May I know...' use panningana super polite-aa irukkum."
        ),
        "english_rule": "Form English questions by placing the auxiliary verb (be/do/have/modal) before the subject.",
        "examples": [
            {"correct": "Do you have any questions for us? / Are you comfortable with shifts?", "incorrect": "You have any questions for us? / You are comfortable with shifts?", "why": "Statements with rising intonation are informal; proper English questions invert the auxiliary and subject."}
        ],
        "questions": [
            ("Convert to a proper question: 'You received the confirmation email.'", ["You received the confirmation email?", "Did you receive the confirmation email?", "Did you received the confirmation email?", "Are you receive the confirmation email?"], "Did you receive the confirmation email?", "Simple past question uses 'Did + subject + base verb'.", "Past question -> 'Did you receive...?'."),
            ("Which is a polite customer question?", ["Tell me your account number.", "May I have your account number, please?", "What your account number?", "You give account number?"], "May I have your account number, please?", "'May I have..., please?' is polite and professional.", "Polite call phrase -> 'May I have...'."),
            ("Choose the correct question:", ["Is she knows the process?", "Does she know the process?", "Does she knows the process?", "She does know the process?"], "Does she know the process?", "Use 'Does + subject + base verb'.", "'Does' + base verb 'know'."),
            ("Which question is grammatically correct?", ["Could you tell me where is the office?", "Could you tell me where the office is?", "Tell me where is office?", "Where the office is?"], "Could you tell me where the office is?", "Embedded indirect questions use statement order ('where the office is') at the end!", "'Could you tell me...' apram 'where the office is' (not 'where is the office')."),
            ("____ we start the mock interview now?", ["Shall", "Do", "Are", "Have"], "Shall", "'Shall we...' is natural for suggesting starting together.", "Start pannalama? -> 'Shall we...'."),
            ("Pick the right Yes/No question for present continuous:", ["Do you waiting long?", "Are you waiting long?", "Have you waiting long?", "Is you waiting long?"], "Are you waiting long?", "BE + subject + V-ing.", "'-ing' irukirathala 'Are you...'."),
            ("How do you ask politely for repetition?", ["Repeat again.", "What?", "Could you please repeat that?", "Say one more time fast."], "Could you please repeat that?", "Never say 'repeat again' (redundant) or blunt 'What?'.", "'Repeat again' vendaam; 'Could you please repeat that?'."),
            ("Choose the correct negative question tag: 'You speak English, ____?'", ["isn't it", "don't you", "aren't you", "didn't you"], "don't you", "Present simple 'You speak' matches tag 'don't you?'.", "Statement 'You speak' -> tag 'don't you?' (not 'isn't it'!)."),
            ("Choose the right tag: 'The call was helpful, ____?'", ["isn't it", "wasn't it", "didn't it", "weren't it"], "wasn't it", "Past verb 'was' takes 'wasn't it?'.", "'Was' iruntha 'wasn't it?'."),
            ("Which question checks availability?", ["When you are free?", "When are you available for the next round?", "When available you?", "Are when you free?"], "When are you available for the next round?", "WH-word + auxiliary 'are' + subject.", "WH + are + you."),
        ],
    },
    {
        "slug": "negative-sentences",
        "title": "Negative Sentences",
        "level": "beginner",
        "tanglish_explanation": (
            "Negative solla 'no' mattum podathinga ('I no know' WRONG!). "
            "BE verbs pakkathula 'not' (I am not, She was not). Action verbs-ku 'do not / does not / did not + base verb' "
            "(I do not know, He doesn't work, We didn't go). Double negatives ('I didn't see nothing') avoid pannunga."
        ),
        "english_rule": "Form negatives by placing 'not' after the auxiliary verb (do/does/did/be/have/modal) and avoid double negatives.",
        "examples": [
            {"correct": "I don't have any problem with night shifts.", "incorrect": "I don't have no problem with night shifts.", "why": "'Don't' + 'no' is a double negative; pair 'don't' with 'any'."}
        ],
        "questions": [
            ("Choose the correct negative sentence:", ["I not like delays.", "I don't like delays.", "I am not like delays.", "I no like delays."], "I don't like delays.", "Simple present negative of action verb 'like' needs 'don't'.", "Action verb negative-ku 'don't/doesn't'."),
            ("She ____ attend the session yesterday.", ["doesn't", "wasn't", "didn't", "hasn't"], "didn't", "Past negative with base verb 'attend' requires 'didn't'.", "Yesterday + base verb 'attend' -> 'didn't'."),
            ("Avoid double negative: 'I didn't receive ____ reply.'", ["no", "any", "nothing", "none"], "any", "Use 'any' after negative verbs like 'didn't'.", "Negative verb pakkathula 'any' varanum, 'no' illa."),
            ("He ____ working in that company anymore.", ["doesn't", "isn't", "didn't", "not"], "isn't", "With '-ing' verb 'working', use 'isn't'.", "'-ing' irukirathala 'isn't'."),
            ("They ____ completed the form yet.", ["didn't", "aren't", "haven't", "don't"], "haven't", "With V3 'completed' and 'yet', use 'haven't'.", "'Completed' (V3) + 'yet' -> 'haven't'."),
            ("Choose the correct sentence:", ["He doesn't knows the answer.", "He don't know the answer.", "He doesn't know the answer.", "He isn't know the answer."], "He doesn't know the answer.", "Third-person singular uses 'doesn't + base verb'.", "He -> 'doesn't know'."),
            ("You ____ worry about making small mistakes while learning.", ["needn't", "don't need", "aren't", "haven't"], "needn't", "'Needn't + base verb' (or 'don't need to + verb') is valid.", "'Don't need' needs 'to'; 'needn't worry' direct-aa correct."),
            ("I ____ sure about the exact salary range.", ["don't", "am not", "didn't", "haven't"], "am not", "'Sure' is an adjective, so use BE ('am not').", "'Sure' adjective -> 'am not sure'."),
            ("We ____ allowed to carry phones inside the test lab.", ["don't", "didn't", "aren't", "haven't"], "aren't", "Passive state uses 'aren't allowed'.", "Passive -> 'aren't allowed'."),
            ("Never say: 'Nothing ____ impossible.'", ["aren't", "isn't", "is", "weren't"], "is", "'Nothing' is already negative, so pair it with positive singular 'is'.", "'Nothing' already negative -> 'Nothing is impossible'."),
        ],
    },
    {
        "slug": "wh-questions",
        "title": "WH Questions (What, Where, When, Why, Who, How)",
        "level": "beginner",
        "tanglish_explanation": (
            "WH Questions formula: WH-Word + Helping Verb + Subject + Main Verb! "
            "Example: 'Where do you live?' (NOT 'Where you live?'). 'Why did you choose BPO?' (NOT 'Why you chose BPO?'). "
            "Who subject-aa iruntha mattum helping verb theva illa: 'Who called you?'."
        ),
        "english_rule": "Standard WH-questions follow the structure: WH-word + Auxiliary + Subject + Main Verb (except when 'Who/What' is the subject).",
        "examples": [
            {"correct": "Why did you apply for this role?", "incorrect": "Why you applied for this role?", "why": "Include auxiliary 'did' before the subject and keep the main verb in base form ('apply')."}
        ],
        "questions": [
            ("____ did you learn about this walk-in drive?", ["How", "Who", "Whom", "Which"], "How", "'How' asks about the means or source.", "Epdi therinjukittinga? -> 'How'."),
            ("Choose the correct WH question:", ["Where you are from?", "Where are you from?", "From where you are?", "Where do you from?"], "Where are you from?", "Invert 'are' and 'you'.", "WH + are + you."),
            ("____ is the shift timing for this process?", ["Who", "What", "Where", "Why"], "What", "Ask about facts/details with 'What'.", "Timing enna -> 'What'."),
            ("____ long does the training period last?", ["What", "When", "How", "Which"], "How", "Duration questions use 'How long'.", "Evlo naal/neram -> 'How long'."),
            ("Choose the right form: 'Who ____ the interview panel today?'", ["is leading", "does leading", "leading", "are lead"], "is leading", "When 'Who' is the subject, follow directly with the singular verb ('is leading').", "'Who' subject-aa iruntha direct verb."),
            ("____ should I contact if I need to reschedule?", ["Who", "Whom", "What", "Where"], "Whom", "Formal object pronoun is 'Whom' (though 'Who' is accepted informally).", "Object-aa varumbothu formal-aa 'Whom'."),
            ("____ of these two time slots works best for you?", ["What", "Which", "Who", "How"], "Which", "Use 'Which' when choosing from a limited set of options.", "Limited options-la choose panna 'Which'."),
            ("Why ____ you choose a Non-IT career path?", ["does", "did", "was", "were"], "did", "With base verb 'choose' for past decision, use 'did'.", "Base verb 'choose' -> 'Why did you choose'."),
            ("____ many years of experience does this role require?", ["What", "Which", "How", "Why"], "How", "Countable quantity uses 'How many'.", "Countable -> 'How many'."),
            ("Where ____ the HR coordinator sitting?", ["is", "does", "do", "has"], "is", "With '-ing' verb 'sitting', use 'is'.", "'-ing' irukirathala 'is'."),
        ],
    },
    {
        "slug": "active-and-passive-voice",
        "title": "Active and Passive Voice",
        "level": "intermediate",
        "tanglish_explanation": (
            "Active voice: Subject action pannum ('The HR selected me' — direct & strong!). "
            "Passive voice: Action yaar mela nadakkutho avanga munnaadi varuvanga ('I was selected by the HR' — process/email-la romba useful!). "
            "Formula: BE + V3 (past participle)."
        ),
        "english_rule": "Active voice highlights the doer (Subject + Verb + Object); Passive voice highlights the receiver (Object + BE + V3).",
        "examples": [
            {"correct": "Your claim was processed yesterday by our billing team.", "incorrect": "Your claim processed yesterday by our billing team.", "why": "Passive voice requires a 'be' auxiliary ('was') before V3 ('processed')."}
        ],
        "questions": [
            ("Convert to passive: 'The manager approved the leave request.'", ["The leave request approved the manager.", "The leave request was approved by the manager.", "The leave request is approved by the manager.", "The manager was approved the leave request."], "The leave request was approved by the manager.", "Simple past active becomes 'was/were + V3'.", "Past active -> 'was approved'."),
            ("Emails ____ checked every morning by the support team.", ["is", "are", "was", "been"], "are", "Plural present passive uses 'are + V3'.", "Plural 'Emails' + daily -> 'are checked'."),
            ("Which sentence is in active voice?", ["The call was answered promptly.", "The agent answered the call promptly.", "The ticket has been closed.", "Customers are assisted politely."], "The agent answered the call promptly.", "The doer ('The agent') performs the action directly.", "Agent action panrathu active voice."),
            ("The new joining letter ____ sent tomorrow.", ["will", "will be", "is been", "was"], "will be", "Future passive uses 'will be + V3'.", "Future passive -> 'will be sent'."),
            ("Your issue is ____ investigated right now.", ["be", "been", "being", "was"], "being", "Present continuous passive uses 'is/are + being + V3'.", "Ongoing passive -> 'is being investigated'."),
            ("Convert to active: 'The caller was guided by Priya.'", ["Priya was guided the caller.", "Priya guided the caller.", "Priya guides the caller.", "The caller guided Priya."], "Priya guided the caller.", "'Was guided' (simple past passive) becomes 'guided' (simple past active).", "Simple past active -> 'Priya guided'."),
            ("All applications ____ reviewed carefully.", ["have been", "has been", "is been", "was been"], "have been", "Plural 'applications' takes 'have been + V3'.", "Plural -> 'have been reviewed'."),
            ("When should we prefer active voice in interviews?", ["Never", "When describing our own achievements and actions", "Only in legal notices", "Only for future tense"], "When describing our own achievements and actions", "Active voice ('I organized the event') sounds confident and clear.", "Interview-la 'I did...' active voice confident-aa irukkum."),
            ("Identify the mistake: 'The invoice has sent to the insurance company.'", ["'The invoice' should be plural", "Missing 'been' -> 'has been sent'", "'To' should be 'for'", "No mistake"], "Missing 'been' -> 'has been sent'", "An invoice cannot send itself; it requires passive 'has been sent'.", "Invoice-a anupunanga (passive) -> 'has been sent'."),
            ("A confirmation SMS ____ delivered within five minutes.", ["will be", "will", "is been", "has"], "will be", "Future passive uses 'will be + V3'.", "Future passive -> 'will be delivered'."),
        ],
    },
    {
        "slug": "direct-and-indirect-speech",
        "title": "Direct and Indirect (Reported) Speech",
        "level": "intermediate",
        "tanglish_explanation": (
            "Office-la oruthar sonna vishayatha innoruvar kitta report pannumbothu indirect speech use aagum! "
            "Direct: She said, 'I am ready.' -> Indirect: She said that she was ready. "
            "Tense one step past-ku pogum (am->was, will->would, can->could), pronouns & time words ('today'->'that day') maarum."
        ),
        "english_rule": "When reporting past speech, shift present tenses back to past, adjust pronouns, and update time/place words.",
        "examples": [
            {"correct": "The HR told me that they would call the next day.", "incorrect": "The HR said me that they will call tomorrow.", "why": "Use 'told + object' (not 'said me'), shift 'will' to 'would', and 'tomorrow' to 'the next day'."}
        ],
        "questions": [
            ("Report: Ravi said, 'I am attending a walk-in today.'", ["Ravi said that he is attending a walk-in today.", "Ravi said that he was attending a walk-in that day.", "Ravi told he attended a walk-in today.", "Ravi said that I was attending a walk-in."], "Ravi said that he was attending a walk-in that day.", "'am' shifts to 'was', 'I' to 'he', and 'today' to 'that day'.", "'am' -> 'was', 'today' -> 'that day'."),
            ("Choose the correct reporting verb: 'She ____ me to bring my certificates.'", ["said", "told", "spoke", "talked"], "told", "When an object ('me') follows directly without 'to', use 'told'.", "'Me' object iruntha 'told me', 'said me' thappu."),
            ("Report: The customer asked, 'Can you check my status?'", ["The customer asked if I could check his status.", "The customer asked can I check his status.", "The customer told me if I can check.", "The customer asked that could I check."], "The customer asked if I could check his status.", "Yes/No questions use 'if/whether' and statement word order with 'could'.", "Yes/No question report panna 'if' + statement order."),
            ("Report: 'I have completed the test,' said Meena.", ["Meena said that she has completed the test.", "Meena said that she had completed the test.", "Meena said that I had completed the test.", "Meena told that she completed."], "Meena said that she had completed the test.", "Present perfect ('have completed') shifts to past perfect ('had completed').", "'Have' -> 'had'."),
            ("Report: The trainer said, 'Practice speaking every day.'", ["The trainer advised us to practice speaking every day.", "The trainer said us practice speaking.", "The trainer asked that practice speaking.", "The trainer told to practice."], "The trainer advised us to practice speaking every day.", "Advice/commands use reporting verb + object + 'to + V1'.", "Advice report panna 'advised us to + V1'."),
            ("Which reporting sentence is WRONG?", ["He said that he was busy.", "He told me that he was busy.", "He said me that he was busy.", "He informed me that he was busy."], "He said me that he was busy.", "Never write 'said me'; use 'said to me' or 'told me'.", "'Said me' eppovum thappu!"),
            ("Report: 'Where do you live?' the interviewer asked.", ["The interviewer asked where did I live.", "The interviewer asked where I lived.", "The interviewer asked where do I live.", "The interviewer said where I lived."], "The interviewer asked where I lived.", "Reported WH-questions drop 'do/did' and use statement order.", "Reported question-la 'did' varathu, statement order 'where I lived'."),
            ("Report: 'I will send the email tomorrow,' he promised.", ["He promised that he would send the email the next day.", "He promised that he will send tomorrow.", "He promised he sends the email.", "He told that he would send tomorrow."], "He promised that he would send the email the next day.", "'Will' -> 'would', 'tomorrow' -> 'the next day'.", "'Will' -> 'would', 'tomorrow' -> 'the next day'."),
            ("When the reporting verb is in present ('She says...'), does the tense change?", ["Yes, always", "No, keep the original tense", "Always shift to future", "Only for questions"], "No, keep the original tense", "If the reporting verb is present ('says'), do not backshift the tense.", "'She says' present-la iruntha tense maaraathu."),
            ("Report: The supervisor said, 'Good job!'", ["The supervisor appreciated our work.", "The supervisor said that good job.", "The supervisor told good job.", "The supervisor asked good job."], "The supervisor appreciated our work.", "Exclamations are paraphrased naturally into reporting verbs.", "Exclamation-a natural-aa paraphrase pannanum."),
        ],
    },
    {
        "slug": "conditionals",
        "title": "Conditionals (Zero, First, Second, Third)",
        "level": "intermediate",
        "tanglish_explanation": (
            "If sentences 4 types: 0) Fact: 'If you heat water, it boils'. 1) Real future possibility: 'If I practice daily, I will clear the interview' (If + present, will + V1). "
            "2) Imaginary present: 'If I had more time, I would practice 2 hours' (If + past, would + V1). "
            "3) Past regret: 'If I had prepared earlier, I would have passed' (If + had V3, would have V3). Note: 'If' clause-la 'will' podathinga!"
        ),
        "english_rule": "Never put 'will' or 'would' inside the 'if' clause in standard conditionals; keep 'will/would' in the result clause.",
        "examples": [
            {"correct": "If you listen patiently, customers will trust you.", "incorrect": "If you will listen patiently, customers will trust you.", "why": "First conditional uses simple present in the 'if' clause, not 'will'."}
        ],
        "questions": [
            ("If she ____ well, she will get selected.", ["prepares", "will prepare", "prepared", "had prepared"], "prepares", "First conditional: If + simple present, will + V1.", "'If' pakkathula 'will' varathu, simple present 'prepares'."),
            ("If I ____ you, I would arrive 20 minutes early.", ["am", "was", "were", "will be"], "were", "Second conditional advice uses 'If I were you, I would...'.", "Advice pattern: 'If I were you...'."),
            ("If we had checked the address earlier, we ____ missed the bus.", ["wouldn't", "wouldn't have", "won't have", "didn't"], "wouldn't have", "Third conditional: If + had V3, would(n't) have + V3.", "Past regret -> 'wouldn't have missed'."),
            ("If you ____ the instructions, the setup works automatically.", ["follow", "will follow", "followed", "had followed"], "follow", "Zero conditional (general rule): If + present, present.", "General truth -> simple present."),
            ("Choose the correct sentence:", ["If he will come, we will start.", "If he comes, we will start.", "If he came, we will start.", "If he comes, we would start."], "If he comes, we will start.", "Do not put 'will' inside the 'if' clause.", "'If' clause-la 'will' podakoodathu."),
            ("If I knew the medical billing codes, I ____ apply today.", ["will", "would", "can", "shall"], "would", "Imaginary present ('If I knew') pairs with 'would + V1'.", "'Knew' (past) vantha 'would'."),
            ("Unless you ____ clearly, the listener may misunderstand.", ["speak", "don't speak", "will speak", "spoke"], "speak", "'Unless' already means 'if not', so use a positive verb.", "'Unless' kooda 'don't' podakoodathu."),
            ("What ____ you do if a customer started shouting?", ["will", "would", "did", "can"], "would", "Hypothetical interview question uses 'would' + 'started' (past).", "Interview hypothetical -> 'What would you do if...'."),
            ("If they offer me the role, I ____ join immediately.", ["would", "will", "had", "did"], "will", "Real possibility ('offer' present) pairs with 'will'.", "Real future -> 'will'."),
            ("If I ____ harder last month, I would have scored higher.", ["worked", "have worked", "had worked", "work"], "had worked", "Third conditional uses 'had + V3' in the 'if' clause.", "'Would have scored' vantha 'if' clause-la 'had worked'."),
        ],
    },
    {
        "slug": "common-mistakes",
        "title": "Common Grammatical Mistakes (Indian/Tamil Speaker Traps)",
        "level": "intermediate",
        "tanglish_explanation": (
            "Walk-in interviews-la HR udane catch panra top mistakes: "
            "1) 'Myself Vignesh' -> 'My name is Vignesh'. 2) 'I am belong to' -> 'I am from'. 3) 'I passed out in 2024' -> 'I graduated in 2024'. "
            "4) 'Revert back / Return back / Discuss about' -> extra word remove pannunga! 5) 'Cousin brother/sister' -> just 'cousin'. "
            "6) 'Today morning' -> 'This morning'."
        ),
        "english_rule": "Eliminate literal regional translations, redundant prepositions/adverbs, and stative continuous verbs in formal speech.",
        "examples": [
            {"correct": "This morning I graduated and discussed the job profile with my cousin.", "incorrect": "Today morning I passed out and discussed about the job profile with my cousin brother.", "why": "Use 'This morning', 'graduated' (not 'passed out' = fainted), 'discussed' (no 'about'), and 'cousin'."}
        ],
        "questions": [
            ("Which opening is correct in an HR interview?", ["Myself Karthik from Salem.", "I am Karthik, and I am from Salem.", "Myself is Karthik.", "I am belong to Salem."], "I am Karthik, and I am from Salem.", "Never start an intro with 'Myself'.", "'Myself' nu start pannaathinga!"),
            ("Fix: 'I completed my MCA, and I passed out in 2025.'", ["I passed away in 2025.", "I graduated in 2025.", "I pass out in 2025.", "I was passed out in 2025."], "I graduated in 2025.", "'Passed out' means fainted in global English; use 'graduated'.", "'Passed out' meaning mayakkam podrathu! 'Graduated' use pannunga."),
            ("Fix: 'Please revert back to me by evening.'", ["Please revert to me / reply to me by evening.", "Please return back to me.", "Please reply back me.", "Please revert again."], "Please revert to me / reply to me by evening.", "'Revert' already means return; 'reply' or 'get back to me' is even clearer.", "'Back' redundant; 'get back to me' or 'reply' best."),
            ("Fix: 'Today morning I practiced for 30 minutes.'", ["Yesterday morning I practiced...", "This morning I practiced for 30 minutes.", "Today night I practiced...", "Morning today I practiced..."], "This morning I practiced for 30 minutes.", "Say 'This morning' (not 'Today morning') and 'Tonight' (not 'Today night').", "'Today morning' illa, 'This morning'."),
            ("Fix: 'I am having two years of experience.'", ["I have two years of experience.", "I am have two years of experience.", "I having two years experience.", "I has two years of experience."], "I have two years of experience.", "'Have' for experience/possession does not take '-ing'.", "Experience-ku 'I have', 'I am having' vendaam."),
            ("Fix: 'Every employees must wear ID cards.'", ["Every employee must wear an ID card.", "Every employees should wears ID.", "All employee must wear ID.", "Each employees must wear ID."], "Every employee must wear an ID card.", "'Every' is always followed by a singular noun.", "'Every' pakkathula singular 'employee'."),
            ("Fix: 'Could you tell me what is your good name?'", ["May I know your name?", "What is your good name?", "Tell your good name.", "Your good name please?"], "May I know your name?", "'Good name' is a literal translation; use 'May I know your name?'.", "'Good name' vendaam; 'May I know your name?' polite."),
            ("Fix: 'I didn't knew about the dress code.'", ["I didn't know about the dress code.", "I wasn't knew about the dress code.", "I don't knew about the dress code.", "I didn't knowing about the dress code."], "I didn't know about the dress code.", "Always use base verb 'know' after 'didn't'.", "'Didn't' + base verb 'know'."),
            ("Fix: 'She is more taller than me.'", ["She is taller than me.", "She is more tall than me.", "She is tallest than me.", "She is very taller than me."], "She is taller than me.", "Never combine 'more' with '-er'.", "'More' + '-er' double comparative thappu."),
            ("Fix: 'I am coping up with the shift timing.'", ["I am coping with the shift timing.", "I am cope up with the shift.", "I coping up with timing.", "I cope upped with timing."], "I am coping with the shift timing.", "The correct phrasal verb is 'cope with' (not 'cope up with').", "'Cope up with' illa, 'cope with' mattum than."),
        ],
    },
    {
        "slug": "subject-verb-object",
        "title": "Subject, Verb & Object (Foundation)",
        "level": "beginner",
        "tanglish_explanation": (
            "Tamil-la verb kadaisila varum ('Naan [Subject] customer-kitta [Object] pesinen [Verb]'). "
            "Aana English-la eppovum Subject -> Verb -> Object order than! "
            "Step 1: Yaar seiyuranga? (Subject). Step 2: Enna seiyuranga? (Verb). Step 3: Yaarai/Edhai? (Object)."
        ),
        "english_rule": "Standard English statements follow Subject + Verb + Object (SVO) order, unlike Tamil's SOV order.",
        "examples": [
            {"correct": "The agent (S) resolved (V) the billing issue (O).", "incorrect": "The agent the billing issue resolved.", "why": "English places the verb immediately after the subject, before the object."}
        ],
        "questions": [
            ("Identify the OBJECT in: 'Priya sent the confirmation email.'", ["Priya", "sent", "the confirmation email", "confirmation"], "the confirmation email", "Priya (Subject) sent (Verb) what? The confirmation email (Object).", "Enna anupinanga? -> Confirmation email (Object)."),
            ("Identify the SUBJECT in: 'Clear answers impress every interviewer.'", ["Clear answers", "impress", "every interviewer", "interviewer"], "Clear answers", "'Clear answers' performs the action 'impress'.", "Yaar/Edhu action pannuthu? Clear answers."),
            ("Identify the VERB in: 'Customers expect polite updates.'", ["Customers", "expect", "polite", "updates"], "expect", "'Expect' is the action/state verb.", "Action/feeling word 'expect'."),
            ("Arrange into clean SVO order: 'the caller / helped / Karthik'", ["Karthik the caller helped.", "Helped Karthik the caller.", "Karthik helped the caller.", "The caller Karthik helped."], "Karthik helped the caller.", "Subject (Karthik) + Verb (helped) + Object (the caller).", "S + V + O order."),
            ("Which sentence has NO object (intransitive verb)?", ["She answered the phone.", "He smiled politely.", "We checked the claim.", "They wrote an email."], "He smiled politely.", "'Smiled' does not pass action onto an object.", "'Smiled' pakkathula object illa, adverb 'politely' than irukku."),
            ("Pick the correct English order for 'Naan interview attend pannen':", ["I interview attended.", "I attended the interview.", "Attended I interview.", "Interview I attended."], "I attended the interview.", "Subject (I) + Verb (attended) + Object (the interview).", "Tamil SOV -> English SVO."),
            ("In 'The HR manager asked a difficult question', what is the verb?", ["HR manager", "asked", "difficult", "question"], "asked", "'Asked' is the main past-tense verb.", "Verb = 'asked'."),
            ("Which word is the direct object in: 'I updated my resume yesterday.'?", ["I", "updated", "my resume", "yesterday"], "my resume", "'Yesterday' is a time adverb; 'my resume' is the object.", "'My resume' = direct object."),
            ("Choose the natural SVO sentence:", ["Every morning English I practice.", "I practice English every morning.", "Practice I English every morning.", "English I every morning practice."], "I practice English every morning.", "S (I) + V (practice) + O (English) + Time (every morning).", "Time expression sentence end-la varum."),
            ("Identify the subject pronoun in object position error:", ["She thanked he.", "She thanked him.", "She thanked they.", "She thanked I."], "She thanked him.", "Use object pronoun ('him') after the verb.", "Verb apram object pronoun 'him' varanum."),
        ],
    },
    {
        "slug": "sentence-structure",
        "title": "Sentence Structure (Building Natural Sentences Step by Step)",
        "level": "beginner",
        "tanglish_explanation": (
            "Oru natural English sentence step-by-step-aa build panna indha order follow pannunga: "
            "Subject + Helping/Main Verb + Object + Place + Time! "
            "Example: 'I (S) attended (V) a walk-in interview (O) in Chennai (Place) yesterday morning (Time).'"
        ),
        "english_rule": "Place expressions come before time expressions at the end of a clause: S + V + O + Place + Time.",
        "examples": [
            {"correct": "We practiced mock interviews at the training center yesterday.", "incorrect": "Yesterday at the training center mock interviews we practiced.", "why": "Standard neutral English places S+V+O first, followed by Place and then Time."}
        ],
        "questions": [
            ("Choose the most natural word order:", ["I submitted yesterday my resume at the reception.", "I submitted my resume at the reception yesterday.", "At the reception yesterday I my resume submitted.", "My resume I submitted yesterday at the reception."], "I submitted my resume at the reception yesterday.", "S + V + O + Place ('at the reception') + Time ('yesterday').", "Object -> Place -> Time order."),
            ("Which sentence is complete?", ["Because I practiced daily.", "Although the call was difficult.", "I stayed calm and solved the customer's issue.", "Waiting for the HR team."], "I stayed calm and solved the customer's issue.", "Has complete subject and finite verbs without dangling conjunctions.", "Full subject + verb irukkanum."),
            ("Fix the missing verb: 'I comfortable with rotational shifts.'", ["I am comfortable with rotational shifts.", "I do comfortable with rotational shifts.", "I have comfortable with rotational shifts.", "Comfortable I am shifts."], "I am comfortable with rotational shifts.", "English needs a 'be' verb ('am') before adjectives.", "'Am' missing before 'comfortable'."),
            ("Where does 'always' normally go?", ["Always I speak politely.", "I always speak politely.", "I speak politely always.", "I speak always politely."], "I always speak politely.", "Frequency adverbs go before the main verb (or after 'be').", "'Always/Usually' main verb-ku munnaadi varum."),
            ("Where does 'always' go with 'is/am/are'?", ["I always am punctual.", "I am always punctual.", "Always I am punctual.", "I am punctual always."], "I am always punctual.", "Frequency adverbs go AFTER 'am/is/are'.", "'Am/is/are' apram 'always' varum."),
            ("Choose the correct expanded sentence:", ["She speaks English clearly on customer calls.", "She clearly English speaks on customer calls.", "On customer calls English she speaks.", "Speaks she English clearly on calls."], "She speaks English clearly on customer calls.", "S + V + O + Manner ('clearly') + Place/Context.", "Clean SVO + manner + place."),
            ("Identify the fragmented (incomplete) sentence:", ["Please call me back.", "Thank you for waiting.", "If you need any further help with your order.", "I can assist you right now."], "If you need any further help with your order.", "'If...' clause without a main result clause is incomplete.", "'If...' matum sonna incomplete."),
            ("Build step-by-step: Subject='The team', Verb='resolved', Object='15 tickets', Time='this morning'", ["This morning 15 tickets resolved the team.", "The team resolved 15 tickets this morning.", "Resolved the team 15 tickets this morning.", "The team this morning 15 tickets resolved."], "The team resolved 15 tickets this morning.", "S + V + O + Time.", "SVO + Time."),
            ("Which order sounds natural in an email?", ["Kindly find attached my updated resume.", "Attached my resume kindly find.", "My updated resume find kindly attached.", "Find attached resume my updated kindly."], "Kindly find attached my updated resume.", "Standard polite business structure.", "Standard formal email opener."),
            ("Choose the clean indirect statement:", ["I don't know where is the conference room.", "I don't know where the conference room is.", "I don't know where conference room.", "I am not knowing where is it."], "I don't know where the conference room is.", "Statement order after 'where' inside an embedded clause.", "'Where the conference room is' statement order."),
        ],
    },
    {
        "slug": "pronouns",
        "title": "Pronouns (Subject, Object, Possessive & Reflexive)",
        "level": "beginner",
        "tanglish_explanation": (
            "Subject pronouns (action panravanga): I, you, he, she, it, we, they. "
            "Object pronouns (verb/preposition apram varum): me, you, him, her, it, us, them ('Between you and me', NOT 'between you and I'). "
            "Reflexive pronouns (myself, himself): introduction-la 'Myself Vignesh' nu podakoodathu — 'I completed it myself' nu mattum use pannunga!"
        ),
        "english_rule": "Match pronouns to their grammatical role: subject (I/he/she/they), object (me/him/her/them), possessive (my/mine/their), or reflexive (myself).",
        "examples": [
            {"correct": "The trainer gave Karthik and me helpful feedback.", "incorrect": "The trainer gave Karthik and I helpful feedback.", "why": "After the verb 'gave', use object pronoun 'me' (test by dropping 'Karthik and': 'gave me', not 'gave I')."}
        ],
        "questions": [
            ("Choose the correct pronoun: 'Between you and ____, this practice really helps.'", ["I", "me", "myself", "mine"], "me", "After preposition 'between', use object pronoun 'me'.", "Preposition 'between' apram 'me' than varanum."),
            ("Choose the correct subject: '____ and my friend attended two walk-ins.'", ["Me", "Myself", "I", "Mine"], "I", "Subject position takes 'I'.", "Subject-la 'My friend and I'."),
            ("Which sentence uses 'myself' correctly?", ["Myself is Vignesh.", "Myself completed MCA.", "I prepared the presentation myself.", "Please send the email to myself."], "I prepared the presentation myself.", "'Myself' emphasizes 'I' — never replaces 'I' or 'me'.", "Emphasis-ku mattum 'myself' use pannunga."),
            ("Choose the right possessive pronoun: 'This folder is ____.'", ["my", "mine", "me", "I"], "mine", "'Mine' stands alone without a noun; 'my' needs a noun ('my folder').", "Noun illana 'mine', noun iruntha 'my'."),
            ("Fill in: 'The team shared ____ ideas clearly.'", ["there", "their", "they're", "them"], "their", "'Their' shows possession; 'there' is place; 'they're' = they are.", "Possession-ku 'their'."),
            ("Fix: 'Each caller must confirm ____ date of birth.'", ["their", "its", "they", "them"], "their", "Modern standard accepts singular 'their' or 'his or her' for unspecified gender.", "'Their' natural-aa singular unspecified person-ku use aagum."),
            ("Fill in: 'The manager appreciated ____ for handling the angry caller calmly.'", ["we", "us", "our", "ours"], "us", "After verb 'appreciated', use object pronoun 'us'.", "Verb apram object 'us'."),
            ("Choose the correct sentence:", ["Its a great opportunity.", "It's a great opportunity.", "Its' a great opportunity.", "It is'nt a great opportunity."], "It's a great opportunity.", "'It's' = 'It is'; 'Its' = possessive ('its benefits').", "'It's' = It is; 'Its' = adhanudaya."),
            ("Fill in: 'The customer ____ thanked the agent for quick help.'", ["himself", "hisself", "him", "he"], "himself", "Standard reflexive pronoun is 'himself' (never 'hisself').", "'Hisself' nu oru word English-la illa!"),
            ("Choose the right relative pronoun for a person: 'The candidate ____ spoke calmly got selected.'", ["which", "who", "what", "whom"], "who", "Use 'who' for people in subject position.", "Manushangalukku subject-la 'who'."),
        ],
    },
    {
        "slug": "complex-compound-sentences",
        "title": "Complex & Compound Sentences (Advanced Fluency)",
        "level": "advanced",
        "tanglish_explanation": (
            "Short sentences-a mattum pesama natural-aa connect panna 2 ways: "
            "1) Compound Sentence: Rendu complete sentences + FANBOYS (for, and, nor, but, or, yet, so). Example: 'I was nervous, yet I answered clearly.' "
            "2) Complex Sentence: Main idea + Supporting idea using although, because, while, since, when, if. Example: 'Although I am a fresher, I adapt quickly to new tools.'"
        ),
        "english_rule": "Compound sentences join two independent clauses with coordinating conjunctions; complex sentences join a main clause with a dependent clause using subordinating conjunctions.",
        "examples": [
            {"correct": "While my degree gave me technical fundamentals, my passion lies in communicating with people.", "incorrect": "While my degree gave me technical fundamentals, but my passion lies in communicating with people.", "why": "Do not combine 'while/although' with 'but' in the same sentence."}
        ],
        "questions": [
            ("Identify the COMPOUND sentence:", ["Because I practiced, I improved.", "I practiced daily, and my confidence grew.", "Although it was hard, I tried.", "When the call came, I answered."], "I practiced daily, and my confidence grew.", "Two independent clauses joined by ', and'.", "Rendu full sentences + 'and/but/so' = Compound."),
            ("Identify the COMPLEX sentence:", ["I woke up early and revised notes.", "I revised my notes, so I felt ready.", "Although I was nervous, I spoke clearly.", "She smiled and greeted the customer."], "Although I was nervous, I spoke clearly.", "Dependent clause ('Although I was nervous') + independent clause.", "'Although/Because/When' + main clause = Complex."),
            ("Fix the punctuation / conjunction error: 'Although I am a fresher, but I learn fast.'", ["Although I am a fresher, I learn fast.", "Although I am a fresher, so I learn fast.", "Because I am a fresher, but I learn fast.", "I am a fresher although, I learn fast."], "Although I am a fresher, I learn fast.", "Never pair 'although' with 'but'.", "'Although' kooda 'but' poda koodathu."),
            ("Combine naturally: 'The caller was upset. I listened patiently.'", ["The caller was upset, so I listened patiently.", "The caller was upset, because I listened patiently.", "Although the caller was upset, so I listened.", "The caller was upset I listened patiently."], "The caller was upset, so I listened patiently.", "Cause followed by action uses ', so'.", "Cause -> ', so' + Action."),
            ("Which connector shows contrast smoothly in an interview?", ["Therefore", "Whereas / While", "Because", "For example"], "Whereas / While", "'While/Whereas' contrasts two ideas naturally.", "Contrast kaatta 'While / Whereas'."),
            ("Spot the comma splice error:", ["I finished the test, and I reviewed my mistakes.", "I finished the test, I reviewed my mistakes.", "After I finished the test, I reviewed my mistakes.", "I finished the test; then I reviewed my mistakes."], "I finished the test, I reviewed my mistakes.", "Joining two full sentences with only a comma is a comma splice — add 'and/so' or use a semicolon/period.", "Rendu full sentences naduvula comma mattum podakoodathu."),
            ("Choose the strongest professional complex sentence:", ["I completed MCA. I want Non-IT. I like people.", "Even though I studied MCA, I chose Non-IT operations because I excel at client communication.", "I completed MCA and I want Non-IT and I like people.", "Although MCA, I like people so Non-IT."], "Even though I studied MCA, I chose Non-IT operations because I excel at client communication.", "Smoothly links background, choice, and reason in one coherent sentence.", "Contrast + Choice + Reason ore flow-la!"),
            ("Which word introduces a condition in a complex sentence?", ["Unless", "And", "Yet", "So"], "Unless", "'Unless' (= if not) starts a dependent conditional clause.", "'Unless' conditional clause start pannum."),
            ("Complete: '____ I receive the offer letter, I will relocate immediately.'", ["Once", "But", "Yet", "However"], "Once", "'Once' smoothly links a future trigger event to your action.", "Adhu nadantha udane -> 'Once...'."),
            ("Which sentence uses 'however' correctly?", ["I practiced hard, however I paused twice.", "I practiced hard; however, I still paused twice.", "However I practiced hard, but I paused.", "I practiced hard however, I paused."], "I practiced hard; however, I still paused twice.", "Conjunctive adverbs like 'however' require a semicolon or period before them and a comma after.", "'However' munnaadi semicolon/period, apram comma."),
        ],
    },
]
