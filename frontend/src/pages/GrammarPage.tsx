import React, { useEffect, useState } from "react";
import { BookOpen, CheckCircle2, HelpCircle, Lock, RotateCcw, XCircle } from "lucide-react";
import {
  Card,
  ErrorBanner,
  ProgressBar,
  SectionHeader,
  SpeakAloudButton,
  TanglishBox,
} from "../components/CommonUI";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../lib/api";

export const GrammarPage: React.FC = () => {
  const { contentOverview, activeProfile, refreshContent } = useAuth();
  const [selectedSlug, setSelectedSlug] = useState<string>("");
  const [questions, setQuestions] = useState<any[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [result, setResult] = useState<any | null>(null);
  const [loadingQ, setLoadingQ] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [startTime, setStartTime] = useState<number>(Date.now());

  const topics = contentOverview?.grammar_topics || [];

  useEffect(() => {
    if (topics.length && !selectedSlug) {
      setSelectedSlug(topics[0].slug);
    }
  }, [topics, selectedSlug]);

  const loadQuestions = async (slug: string) => {
    setLoadingQ(true);
    setError(null);
    setResult(null);
    setAnswers({});
    setStartTime(Date.now());
    try {
      const qs = await apiFetch<any[]>(`/api/questions?category=grammar&topic=${slug}&limit=20`);
      setQuestions(qs);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoadingQ(false);
    }
  };

  useEffect(() => {
    if (selectedSlug && activeProfile) {
      loadQuestions(selectedSlug);
    }
  }, [selectedSlug, activeProfile]);

  const activeTopic = topics.find((t: any) => t.slug === selectedSlug);
  const adaptive = contentOverview?.adaptive_state;
  const foundationBlocked =
    activeTopic &&
    activeTopic.level !== "beginner" &&
    adaptive &&
    !adaptive.foundation_ready &&
    (adaptive.foundation_pending?.length || 0) > 0;

  const handleSubmitAssessment = async () => {
    if (!questions.length) return;
    const payloadAnswers = questions
      .filter((q) => answers[q.id])
      .map((q) => ({ question_id: q.id, selected_answer: answers[q.id] }));

    if (payloadAnswers.length < questions.length) {
      setError(`Please answer all ${questions.length} questions before submitting.`);
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const timeSec = Math.max(5, Math.round((Date.now() - startTime) / 1000));
      const res = await apiFetch("/api/quizzes/submit", {
        method: "POST",
        body: JSON.stringify({
          category: "grammar",
          topic: selectedSlug,
          difficulty: activeTopic?.level || "beginner",
          time_taken_sec: timeSec,
          answers: payloadAnswers,
        }),
      });
      setResult(res);
      await refreshContent();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (!contentOverview) {
    return <div className="h-64 animate-pulse rounded-2xl bg-[#F0EEFF]" />;
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Grammar Academy — Beginner to Advanced"
        subtitle="Tanglish explanations, step-by-step sentence construction, common mistake comparisons, and foundation-gated assessments."
        badge={`${topics.length} Topics`}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Topic Curriculum Sidebar */}
        <Card className="p-3 lg:col-span-4">
          <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
            Grammar Curriculum
          </p>
          <div className="max-h-[650px] space-y-1 overflow-y-auto pr-1">
            {topics.map((t: any) => {
              const pKey = `english-grammar:grammar-${t.slug}`;
              const prog = contentOverview.progress?.[pKey];
              const isSelected = selectedSlug === t.slug;
              return (
                <button
                  key={t.slug}
                  type="button"
                  onClick={() => setSelectedSlug(t.slug)}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-xs transition ${
                    isSelected
                      ? "bg-brand-600 font-semibold text-white shadow-sm"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <div className="min-w-0 truncate">
                    <p className="truncate">{t.title}</p>
                    <p
                      className={`text-[10px] capitalize ${
                        isSelected ? "text-brand-100" : "text-slate-400"
                      }`}
                    >
                      {t.level} • {t.question_count} questions
                    </p>
                  </div>
                  {prog?.status === "completed" && (
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        isSelected
                          ? "bg-white/20 text-white"
                          : "bg-emerald-50 text-emerald-700"
                      }`}
                    >
                      {prog.score ?? 100}%
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Active Lesson & Practice Workspace */}
        <div className="space-y-5 lg:col-span-8">
          {activeTopic && (
            <Card className="space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold capitalize text-brand-700">
                    {activeTopic.level}
                  </span>
                  <h2 className="mt-1 text-lg font-bold text-[#172033]">{activeTopic.title}</h2>
                </div>
                <BookOpen className="h-5 w-5 text-brand-600" />
              </div>

              <TanglishBox title="Tanglish Explanation" text={activeTopic.tanglish_explanation} />

              <div className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                  English Rule & Step-by-Step Sentence Construction
                </p>
                <p className="mt-1 text-sm font-medium text-[#172033]">
                  {activeTopic.english_rule}
                </p>
                <p className="mt-2 text-xs text-[#64748B]">
                  Step 1: Pick your Subject → Step 2: Match Helping/Main Verb to tense & number → Step 3: Add Object + Place + Time.
                </p>
              </div>

              {activeTopic.examples?.map((ex: any, i: number) => (
                <div key={i} className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-emerald-800">✓ Natural Usage</span>
                      <SpeakAloudButton text={ex.correct} label="Hear" />
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-[#172033]">{ex.correct}</p>
                  </div>
                  <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3.5 text-xs">
                    <span className="font-bold text-rose-800">âœ— Common Mistake</span>
                    <p className="mt-1.5 text-sm font-medium text-[#172033] line-through decoration-rose-400">
                      {ex.incorrect}
                    </p>
                    <p className="mt-1.5 text-slate-700">
                      <span className="font-semibold">Why: </span>
                      {ex.why}
                    </p>
                  </div>
                </div>
              ))}
            </Card>
          )}

          {/* Topic Practice & Assessment */}
          <Card className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-[#172033]">
                  Practice & Topic Assessment ({questions.length} Questions)
                </h3>
                <p className="text-xs text-[#64748B]">
                  Answer every question to view Tanglish & rule explanations and update your accuracy.
                </p>
              </div>
              {result && (
                <button
                  type="button"
                  onClick={() => loadQuestions(selectedSlug)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8EAF2] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#F7F8FC]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Retake
                </button>
              )}
            </div>

            {error && <div className="mt-3"><ErrorBanner message={error} /></div>}

            {foundationBlocked && (
              <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950">
                <div className="flex items-center gap-2 font-bold">
                  <Lock className="h-4 w-4 text-amber-700" />
                  <span>Foundation Check Required Before Advanced Assessment</span>
                </div>
                <p className="mt-1 leading-relaxed">
                  You have passed {adaptive.foundation_passed_count} of {adaptive.foundation_total_count} core foundation checks (need at least 4 at ≥70% before unlocking intermediate/advanced tests).
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedSlug(adaptive.foundation_pending[0])}
                  className="mt-2.5 rounded-xl bg-amber-700 px-3.5 py-2 font-semibold text-white transition hover:bg-amber-800"
                >
                  Go to Pending Foundation ({adaptive.foundation_pending[0].replace(/-/g, " ")})
                </button>
              </div>
            )}

            {result && (
              <div className="mt-4 space-y-2 rounded-xl border border-brand-200 bg-brand-50/70 p-4">
                <p className="text-sm font-bold text-brand-900">
                  Assessment Score: {result.score} / {result.total_questions} ({result.accuracy_pct}%)
                </p>
                <ProgressBar value={result.accuracy_pct} colorClass={result.accuracy_pct >= 70 ? "bg-emerald-500" : "bg-amber-500"} />
                <p className="text-xs text-brand-800">
                  Completed in {result.time_taken_sec}s. Review every answer and Tanglish tip below.
                </p>
              </div>
            )}

            {!foundationBlocked && (loadingQ ? (
              <div className="mt-4 h-36 animate-pulse rounded-xl bg-slate-100" />
            ) : (
              <div className="mt-4 space-y-4">
                {questions.map((q, idx) => {
                  const reviewItem = result?.review?.find((r: any) => r.question_id === q.id);
                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-4"
                    >
                      <p className="text-sm font-semibold text-[#172033]">
                        {idx + 1}. {q.prompt}
                      </p>
                      <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                        {q.options.map((opt: string) => {
                          const selected = answers[q.id] === opt;
                          let cls =
                            "border-[#E8EAF2] bg-white text-slate-800 hover:border-brand-300";
                          if (reviewItem) {
                            if (opt === reviewItem.correct_answer) {
                              cls =
                                "border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold";
                            } else if (selected && !reviewItem.is_correct) {
                              cls =
                                "border-rose-400 bg-rose-50 text-rose-900";
                            }
                          } else if (selected) {
                            cls =
                              "border-brand-600 bg-brand-50 text-brand-900 font-semibold ring-1 ring-brand-600";
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              disabled={Boolean(result)}
                              onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                              className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${cls}`}
                            >
                              <span>{opt}</span>
                              {reviewItem && opt === reviewItem.correct_answer && (
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                              )}
                              {reviewItem && selected && !reviewItem.is_correct && (
                                <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {reviewItem && (
                        <div className="mt-3 rounded-xl bg-white p-3 text-xs ring-1 ring-[#E8EAF2]">
                          <p className="text-slate-700">
                            <span className="font-semibold text-[#172033]">Explanation: </span>
                            {reviewItem.explanation}
                          </p>
                          {reviewItem.tanglish_note && (
                            <p className="mt-1 font-medium text-amber-800">
                              Tanglish: {reviewItem.tanglish_note}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}

                {!result && questions.length > 0 && (
                  <div className="flex items-center justify-between pt-2">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#64748B]">
                      <HelpCircle className="h-3.5 w-3.5" />
                      {Object.keys(answers).length}/{questions.length} answered
                    </span>
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={handleSubmitAssessment}
                      className="rounded-xl bg-brand-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-700 active:scale-[0.98] disabled:opacity-50"
                    >
                      {submitting ? "Grading..." : "Submit Grammar Assessment"}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
};
