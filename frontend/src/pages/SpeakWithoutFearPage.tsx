import React, { useEffect, useState } from "react";
import { ArrowRight, BrainCircuit, CheckCircle2, Clock, RotateCcw, ShieldAlert } from "lucide-react";
import { Card, ErrorBanner, SectionHeader, SpeakAloudButton, TanglishBox } from "../components/CommonUI";
import { SpeakingRecorder } from "../components/SpeakingRecorder";
import { apiFetch } from "../lib/api";

export const SpeakWithoutFearPage: React.FC = () => {
  const [difficultyOpt, setDifficultyOpt] = useState<number | "auto">("auto");
  const [session, setSession] = useState<any | null>(null);
  const [thinkLeft, setThinkLeft] = useState<number>(0);
  const [isFollowup, setIsFollowup] = useState(false);
  const [currentQuestionText, setCurrentQuestionText] = useState("");
  const [feedback, setFeedback] = useState<any | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (thinkLeft <= 0) return;
    const id = window.setInterval(() => {
      setThinkLeft((p) => (p <= 1 ? 0 : p - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [thinkLeft]);

  const startNewQuestion = async (overrideDiff?: number) => {
    setError(null);
    setFeedback(null);
    setShowHint(false);
    setIsFollowup(false);
    try {
      const payload =
        overrideDiff !== undefined
          ? { difficulty: overrideDiff }
          : difficultyOpt === "auto"
          ? {}
          : { difficulty: difficultyOpt };
      const res = await apiFetch<any>("/api/unexpected/start", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setSession(res);
      setCurrentQuestionText(res.question.text);
      setThinkLeft(res.question.thinking_seconds || 10);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSubmit = async (payload: { text: string; durationSec: number }) => {
    if (!session) return;
    const res = await apiFetch<any>(`/api/unexpected/${session.session_id}/respond`, {
      method: "POST",
      body: JSON.stringify({
        answer: payload.text,
        duration_sec: payload.durationSec,
        is_followup: isFollowup,
      }),
    });
    setFeedback(res);
  };

  const moveToFollowup = () => {
    if (!feedback?.followup_question) return;
    setCurrentQuestionText(feedback.followup_question);
    setIsFollowup(true);
    setFeedback(null);
    setShowHint(false);
    setThinkLeft(8);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Speak Without Fear — Unexpected Question Trainer"
        subtitle="Answer unfamiliar questions independently without memorized scripts: 1. Direct Answer → 2. Reason → 3. Explanation → 4. Example → 5. Conclusion."
        badge="Independent Thinking"
      />

      {error && <ErrorBanner message={error} />}

      {!session ? (
        <Card className="space-y-5 p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <BrainCircuit className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#172033]">How This Training Works</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                Sample answers stay hidden before your attempt. You receive one unexpected question, a short 10-second thinking timer, DREEC structure evaluation, grammar corrections, and a dynamic follow-up question.
              </p>
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-5">
            {[
              "1. Direct Answer",
              "2. Reason",
              "3. Explanation",
              "4. Example",
              "5. Conclusion",
            ].map((s) => (
              <div
                key={s}
                className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] px-3 py-2.5 text-center text-xs font-semibold text-slate-800"
              >
                {s}
              </div>
            ))}
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#64748B]">
              Difficulty Mode
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                ["auto", "Adaptive (Recommended)"],
                [1, "Level 1 — Familiar Situations"],
                [2, "Level 2 — Workplace & Opinions"],
                [3, "Level 3 — Abstract & Pressure"],
              ].map(([val, lbl]) => (
                <button
                  key={String(val)}
                  type="button"
                  onClick={() => setDifficultyOpt(val as any)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    difficultyOpt === val
                      ? "bg-brand-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-[#F0EEFF]"
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => startNewQuestion()}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-brand-700 active:scale-[0.98]"
          >
            <span>Generate Unexpected Question</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </Card>
      ) : (
        <Card className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
              Level {session.difficulty} • {isFollowup ? "Follow-up Question" : "Primary Question"}
            </span>
            <div className="flex items-center gap-2">
              {thinkLeft > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                  <Clock className="h-3.5 w-3.5 animate-pulse" />
                  Thinking Time: {thinkLeft}s
                </span>
              )}
              <button
                type="button"
                onClick={() => startNewQuestion()}
                className="inline-flex items-center gap-1 rounded-xl border border-[#E8EAF2] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#F7F8FC]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                New Question
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 p-5 text-white shadow-soft">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-200">
                <ShieldAlert className="mr-1 inline h-3.5 w-3.5" />
                Respond In Your Own Words
              </span>
              <SpeakAloudButton text={currentQuestionText} label="Hear Question" />
            </div>
            <p className="mt-2 font-display text-base font-semibold leading-relaxed sm:text-lg">
              {currentQuestionText}
            </p>
          </div>

          <SpeakingRecorder
            mode="unexpected_trainer"
            topicId={session.question.id}
            topicTitle={currentQuestionText}
            prompt={currentQuestionText}
            defaultTargetSec={60}
            allowDurationSelect={true}
            frameworkMode={true}
            submitLabel="Evaluate My Original Answer"
            customSubmitHandler={handleSubmit}
          />

          {feedback && (
            <div className="space-y-4 rounded-2xl border border-[#E8EAF2] bg-[#F7F8FC] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span className="text-sm font-bold text-[#172033]">
                    Evaluation — Score {feedback.evaluation.scores.overall}/100
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  className="text-xs font-semibold text-brand-700 hover:underline"
                >
                  {showHint ? "Hide Structure Hint" : "Need a Small Thinking Hint?"}
                </button>
              </div>

              {showHint && feedback.tanglish_hint && (
                <TanglishBox title="Small Thinking Hint" text={feedback.tanglish_hint} />
              )}

              <div>
                <p className="text-xs font-semibold text-slate-700">DREEC Structure Check</p>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {Object.entries(feedback.dreec_coverage).map(([k, ok]) => (
                    <span
                      key={k}
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                        ok
                          ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
                          : "bg-white text-[#64748B] ring-1 ring-[#E8EAF2]"
                      }`}
                    >
                      {ok ? "✓ " : "○ "}
                      {k.replace("_", " ")}
                    </span>
                  ))}
                </div>
              </div>

              {feedback.evaluation.improved_version && (
                <div className="rounded-xl border border-brand-200 bg-white p-3.5 text-xs">
                  <p className="font-bold text-brand-900">Polished Natural Upgrade</p>
                  <p className="mt-1 text-sm text-slate-800">
                    {feedback.evaluation.improved_version}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {feedback.followup_question ? (
                  <button
                    type="button"
                    onClick={moveToFollowup}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700"
                  >
                    <span>Answer Dynamic Follow-Up Question</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => startNewQuestion(feedback.suggested_next_difficulty)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700"
                  >
                    <span>Next Question (Level {feedback.suggested_next_difficulty})</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}
        </Card>
      )}
    </div>
  );
};
