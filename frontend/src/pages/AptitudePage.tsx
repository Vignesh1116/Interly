import React, { useEffect, useState } from "react";
import { CheckCircle2, Clock, Play, RotateCcw, XCircle } from "lucide-react";
import { Card, EmptyState, ErrorBanner, ProgressBar, SectionHeader } from "../components/CommonUI";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../lib/api";

export const AptitudePage: React.FC = () => {
  const { activeProfile } = useAuth();
  const [category, setCategory] = useState<"verbal" | "quant" | "logical">("verbal");
  const [difficulty, setDifficulty] = useState<string>("all");
  const [questions, setQuestions] = useState<any[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [started, setStarted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [startTimestamp, setStartTimestamp] = useState(Date.now());
  const [result, setResult] = useState<any | null>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const loadHistory = () => {
    apiFetch<any[]>("/api/quizzes/history?limit=15")
      .then((rows) => setHistory(rows.filter((r) => ["verbal", "quant", "logical"].includes(r.category))))
      .catch(() => {});
  };

  useEffect(() => {
    if (activeProfile) loadHistory();
  }, [activeProfile]);

  useEffect(() => {
    if (!started || result) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [started, result]);

  const startTest = async () => {
    setError(null);
    setResult(null);
    setAnswers({});
    try {
      const qs = await apiFetch<any[]>(
        `/api/questions?category=${category}&difficulty=${difficulty}&limit=15`
      );
      if (!qs.length) {
        setError("No questions matched this filter. Try 'Mixed (All Levels)'.");
        return;
      }
      setQuestions(qs);
      setSecondsLeft(qs.length * 45);
      setStartTimestamp(Date.now());
      setStarted(true);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const submitTest = async () => {
    const answered = questions
      .filter((q) => answers[q.id])
      .map((q) => ({ question_id: q.id, selected_answer: answers[q.id] }));
    if (answered.length < questions.length) {
      setError(`Please answer all ${questions.length} questions (${answered.length} answered).`);
      return;
    }
    setError(null);
    const timeTaken = Math.max(5, Math.round((Date.now() - startTimestamp) / 1000));
    const res = await apiFetch("/api/quizzes/submit", {
      method: "POST",
      body: JSON.stringify({
        category,
        topic: `${category}_timed`,
        difficulty,
        time_taken_sec: timeTaken,
        answers: answered,
      }),
    });
    setResult(res);
    loadHistory();
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Aptitude & Recruitment Assessment"
        subtitle="Timed Verbal Ability, Quantitative Aptitude, and Logical Reasoning tests with explanations and weak-topic detection."
        badge="Company Screening Prep"
      />

      {error && <ErrorBanner message={error} />}

      {!started && (
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="space-y-5 p-5 lg:col-span-7">
            <h2 className="text-base font-bold text-[#172033]">Configure Timed Assessment</h2>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                1. Assessment Section
              </label>
              <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
                {[
                  ["verbal", "Verbal Ability", "Synonyms, errors, para jumbles, RC, idioms"],
                  ["quant", "Quantitative Aptitude", "%, ratios, averages, profit/loss, time & work"],
                  ["logical", "Logical Reasoning", "Series, coding, directions, blood relations"],
                ].map(([key, title, desc]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCategory(key as any)}
                    className={`rounded-xl border p-3.5 text-left transition ${
                      category === key
                        ? "border-brand-600 bg-brand-50/70 ring-1 ring-brand-600"
                        : "border-[#E8EAF2] bg-white hover:bg-[#F7F8FC]"
                    }`}
                  >
                    <p className="text-sm font-bold text-[#172033]">{title}</p>
                    <p className="mt-1 text-xs text-[#64748B]">{desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                2. Difficulty Level
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {["all", "easy", "medium", "hard"].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDifficulty(d)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold capitalize ${
                      difficulty === d
                        ? "bg-brand-600 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-[#F0EEFF]"
                    }`}
                  >
                    {d === "all" ? "Mixed (All Levels)" : d}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={startTest}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-brand-700 active:scale-[0.98]"
            >
              <Play className="h-4 w-4" />
              Start Timed Assessment
            </button>
          </Card>

          <Card className="p-5 lg:col-span-5">
            <h3 className="text-sm font-bold text-[#172033]">Recent Aptitude Results</h3>
            <div className="mt-3 space-y-2.5">
              {history.length === 0 ? (
                <EmptyState
                  title="No aptitude tests taken yet"
                  description="Start a Verbal, Quantitative, or Logical assessment to track accuracy and weak topics."
                />
              ) : (
                history.map((h) => (
                  <div
                    key={h.id}
                    className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-3 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold uppercase text-[#172033]">{h.category}</span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 font-bold text-brand-700 ring-1 ring-[#E8EAF2]">
                        {h.score}/{h.total_questions} ({h.accuracy_pct}%)
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#64748B]">
                      Difficulty: {h.difficulty} • Time: {h.time_taken_sec}s
                    </p>
                    {h.weak_topics?.length > 0 && (
                      <p className="mt-1 text-[11px] font-medium text-amber-800">
                        Revise: {h.weak_topics.join(", ")}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      )}

      {started && (
        <Card className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base font-bold uppercase text-[#172033]">
                {category} Assessment ({questions.length} Questions)
              </h2>
              <p className="text-xs text-[#64748B]">
                {Object.keys(answers).length}/{questions.length} answered
              </p>
            </div>
            <div className="flex items-center gap-3">
              {!result && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-900 ring-1 ring-amber-200">
                  <Clock className="h-3.5 w-3.5" />
                  {mins}:{secs.toString().padStart(2, "0")}
                </span>
              )}
              <button
                type="button"
                onClick={() => setStarted(false)}
                className="inline-flex items-center gap-1 rounded-xl border border-[#E8EAF2] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#F7F8FC]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {result ? "Back / Retake" : "Cancel"}
              </button>
            </div>
          </div>

          <ProgressBar value={Object.keys(answers).length} max={Math.max(1, questions.length)} />

          {result && (
            <div className="space-y-2 rounded-xl border border-brand-200 bg-brand-50/70 p-4">
              <p className="text-base font-bold text-brand-900">
                Score: {result.score} / {result.total_questions} ({result.accuracy_pct}%)
              </p>
              <p className="text-xs text-brand-800">
                Time taken: {result.time_taken_sec}s
                {result.weak_topics?.length
                  ? ` • Weak topics to revise: ${result.weak_topics.join(", ")}`
                  : " • Great accuracy across all topics!"}
              </p>
            </div>
          )}

          <div className="space-y-4">
            {questions.map((q, idx) => {
              const rev = result?.review?.find((r: any) => r.question_id === q.id);
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-4"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#64748B]">
                    <span className="font-semibold text-brand-700">{q.topic}</span>
                    <span className="capitalize">{q.difficulty}</span>
                  </div>
                  <p className="mt-1 whitespace-pre-line text-sm font-semibold text-[#172033]">
                    {idx + 1}. {q.prompt}
                  </p>
                  <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt: string) => {
                      const chosen = answers[q.id] === opt;
                      const isCorrect = rev && opt === rev.correct_answer;
                      const isWrong = rev && chosen && !rev.is_correct;
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={Boolean(result)}
                          onClick={() => setAnswers((p) => ({ ...p, [q.id]: opt }))}
                          className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs ${
                            isCorrect
                              ? "border-emerald-500 bg-emerald-50 font-semibold text-emerald-900"
                              : isWrong
                              ? "border-rose-400 bg-rose-50 text-rose-900"
                              : chosen
                              ? "border-brand-600 bg-brand-50 font-semibold text-brand-900 ring-1 ring-brand-600"
                              : "border-[#E8EAF2] bg-white hover:bg-[#F7F8FC]"
                          }`}
                        >
                          <span>{opt}</span>
                          {isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                          {isWrong && <XCircle className="h-4 w-4 text-rose-600" />}
                        </button>
                      );
                    })}
                  </div>
                  {rev && (
                    <div className="mt-3 rounded-xl bg-white p-3 text-xs ring-1 ring-[#E8EAF2]">
                      <p className="text-slate-700">
                        <span className="font-semibold text-[#172033]">Solution: </span>
                        {rev.explanation}
                      </p>
                      {rev.tanglish_note && (
                        <p className="mt-1 font-medium text-amber-800">
                          Tip: {rev.tanglish_note}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!result && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={submitTest}
                className="rounded-xl bg-brand-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-brand-700"
              >
                Submit Assessment
              </button>
            </div>
          )}
        </Card>
      )}
    </div>
  );
};
