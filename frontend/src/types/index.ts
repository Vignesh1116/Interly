export interface LearnerProfile {
  id: number;
  user_id: number;
  name: string;
  role_label: string;
  avatar_color: string;
  bio: string;
  personal_intro: string;
  education: string;
  hometown: string;
  target_roles: string[];
  weekly_walkin_slots: number;
  daily_goal_minutes: number;
  streak_days: number;
  last_active_date: string | null;
}

export interface UserAccount {
  id: number;
  email: string;
  full_name: string;
  profiles: LearnerProfile[];
}

export interface GrammarIssue {
  title: string;
  matched_text: string;
  explanation: string;
  tanglish_tip: string;
  suggestion: string;
}

export interface SpeakingEvaluation {
  evaluation_source: "rule_based" | "ai_llm";
  evaluation_note: string;
  ai_coaching_note?: string;
  measured_metrics: {
    word_count: number;
    sentence_count: number;
    duration_sec: number;
    wpm: number | null;
    filler_words_count: number;
    filler_words_breakdown: Record<string, number>;
    repeated_words?: Record<string, number>;
    explanation_completeness_pct?: number;
    pause_count: number | null;
    audio_recorded: boolean;
  };
  scores: {
    relevance: number;
    grammar: number;
    sentence_formation: number;
    vocabulary: number;
    clarity: number;
    structure: number;
    overall: number;
  };
  vocabulary_variety_pct: number;
  grammar_issues: GrammarIssue[];
  framework_coverage: {
    parts: Record<string, boolean>;
    covered_count: number;
    total_parts: number;
  } | null;
  suggestions: string[];
  tanglish_tips: string[];
  improved_version: string;
}

export interface AdaptiveProfile {
  difficulty_tier: "beginner" | "intermediate" | "advanced";
  teaching_style: "tanglish_guided" | "balanced_tanglish_english" | "english_primary";
  teaching_style_note: string;
  avg_competence: number;
  foundation_ready: boolean;
  foundation_passed_count: number;
  foundation_total_count: number;
  foundation_pending: string[];
  measurable_metrics: {
    grammar_accuracy: number | null;
    sentence_formation_accuracy: number | null;
    tense_accuracy: number | null;
    vocabulary_usage: number | null;
    writing_quality: number | null;
    speaking_duration_min: number;
    topic_completion_count: number;
    listening_comprehension: number | null;
    repeated_mistakes_count: number;
    interview_answer_quality: number | null;
    independent_response_ability: number | null;
  };
  weakest_skills: { skill: string; score: number; route: string; action: string }[];
  mastered_concepts: string[];
  needs_repetition: { slug: string; score: number }[];
  active_mistakes_count: number;
  repeated_mistakes: {
    id: number;
    category: string;
    exact_mistake: string;
    occurrence_count: number;
    tanglish_explanation: string;
  }[];
  next_recommendation: {
    title: string;
    reason: string;
    tanglish_reason: string;
    route: string;
    cta: string;
  };
}

export interface DashboardAnalytics {
  profile_id: number;
  profile_name: string;
  streak_days: number;
  weekly_progress_pct: number;
  overall_preparation_score: number;
  grammar_accuracy: number | null;
  speaking_minutes: number;
  avg_speaking_score: number | null;
  speaking_sessions_count: number;
  topics_completed: number;
  aptitude_score: number | null;
  mock_interview_score: number | null;
  mock_interviews_completed: number;
  latest_typing_wpm: number | null;
  avg_typing_wpm: number | null;
  email_attempts_count: number;
  weak_areas: { topic: string; occurrences: number }[];
  upcoming_walkins: {
    id: number;
    slot_label: string;
    company_name: string;
    job_role: string;
    interview_datetime: string;
    location: string;
    status: string;
    checklist_done: number;
    checklist_total: number;
  }[];
  active_day_number: number;
  active_day_title: string;
  todays_tasks: { id: string; label: string; link: string; est_min: number; done: boolean }[];
  activity_timeline: { date: string; speaking_min: number; quizzes: number; interviews: number }[];
  typing_trend: { label: string; wpm: number; accuracy: number }[];
  adaptive?: AdaptiveProfile;
}

export interface WalkInItem {
  id: number;
  slot_label: string;
  company_name: string;
  job_role: string;
  interview_datetime: string;
  location: string;
  job_description: string;
  expected_salary: string;
  shift_details: string;
  required_skills_json: string[];
  checklist_json: { id: string; label: string; done: boolean }[];
  status: string;
  outcome: string;
  questions_asked_json: string[];
  reflection_json: {
    questions_asked?: string;
    difficult_questions?: string;
    communication_rating?: string;
    improvement_plan?: string;
  };
  updated_at?: string;
}
