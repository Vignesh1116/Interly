import React, { useEffect, useState } from "react";
import { CheckCircle2, Clock, Keyboard, Mail, RotateCcw, Send } from "lucide-react";
import { Card, ErrorBanner, ProgressBar, SectionHeader, TanglishBox } from "../components/CommonUI";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../lib/api";

export const TypingEmailPage: React.FC = () => {
  const { contentOverview, activeProfile } = useAuth();
  const [tab, setTab] = useState<"typing" | "email">("typing");

  const [durationOpt, setDurationOpt] = useState<60 | 180 | 300>(60);
  const [passageIdx, setPassageIdx] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [running, setRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [typingSaved, setTypingSaved] = useState<any | null>(null);
  const [typingHistory, setTypingHistory] = useState<any[]>([]);

  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [emailEval, setEmailEval] = useState<any | null>(null);
  const [emailHistory, setEmailHistory] = useState<any[]>([]);
  const [showSampleEmail, setShowSampleEmail] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadHistories = () => {
    apiFetch<any[]>("/api/typing/attempts?limit=15").then(setTypingHistory).catch(() => {});
    apiFetch<any[]>("/api/email/history?limit=10").then(setEmailHistory).catch(() => {});
  };

  useEffect(() => {
    if (activeProfile) loadHistories();
  }, [activeProfile]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const passages = contentOverview?.typing_passages || [];
  const activePassage = passages[passageIdx] || { title: "Standard", text: "" };
  const targetText: string = activePassage.text;

  const elapsed = Math.max(1, durationOpt - secondsLeft);
  let errors = 0;
  for (let i = 0; i < typedText.length; i++) {
    if (typedText[i] !== targetText[i]) errors++;
  }
  const correctChars = Math.max(0, typedText.length - errors);
  const liveWpm = running || typedText.length > 0 ? Math.round(((correctChars / 5) / (elapsed / 60)) * 10) / 10 : 0;
  const liveAccuracy = typedText.length > 0 ? Math.round((correctChars / typedText.length) * 1000) / 10 : 100;

  useEffect(() => {
    if (!running && secondsLeft === 0 && typedText.length > 0 && !typingSaved) {
      saveTypingResult();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, secondsLeft]);

  const startOrResetTyping = (dur: 60 | 180 | 300 = durationOpt) => {
    setDurationOpt(dur);
    setSecondsLeft(dur);
    setTypedText("");
    setRunning(false);
    setTypingSaved(null);
  };

  const handleTypingChange = (val: string) => {
    if (!running && val.length > 0 && secondsLeft > 0) {
      setRunning(true);
    }
    setTypedText(val);
  };

  const saveTypingResult = async () => {
    try {
      const saved = await apiFetch("/api/typing/attempts", {
        method: "POST",
        body: JSON.stringify({
          duration_sec: Math.max(10, durationOpt - secondsLeft || durationOpt),
          wpm: liveWpm,
          accuracy_pct: liveAccuracy,
          chars_typed: typedText.length,
          errors_count: errors,
          prompt_title: activePassage.title,
        }),
      });
      setRunning(false);
      setTypingSaved(saved);
      loadHistories();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const scenarios = contentOverview?.email_scenarios || [];
  const activeScenario = scenarios[scenarioIdx] || scenarios[0];

  const handleEvaluateEmail = async () => {
    if (!activeScenario) return;
    setError(null);
    try {
      const res = await apiFetch<{ evaluation: any }>("/api/email/evaluate", {
        method: "POST",
        body: JSON.stringify({
          scenario_id: activeScenario.id,
          scenario_title: activeScenario.title,
          subject,
          body,
          keywords: activeScenario.keywords,
        }),
      });
      setEmailEval(res.evaluation);
      loadHistories();
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (!contentOverview) {
    return <div className="h-64 animate-pulse rounded-2xl bg-[#F0EEFF]" />;
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Typing & Workplace Email Lab"
        subtitle="Build Non-Voice & Chat Support speed (1m/3m/5m tests) and practice clear, polite professional emails."
      />

      {error && <ErrorBanner message={error} />}

      <div className="flex flex-wrap gap-2 border-b border-[#E8EAF2] pb-3">
        <button
          type="button"
          onClick={() => setTab("typing")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
            tab === "typing"
              ? "bg-brand-600 text-white"
              : "bg-white text-slate-700 ring-1 ring-[#E8EAF2]"
          }`}
        >
          <Keyboard className="h-4 w-4" />
          Typing Speed Test (1m / 3m / 5m)
        </button>
        <button
          type="button"
          onClick={() => setTab("email")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
            tab === "email"
              ? "bg-brand-600 text-white"
              : "bg-white text-slate-700 ring-1 ring-[#E8EAF2]"
          }`}
        >
          <Mail className="h-4 w-4" />
          Email Writing Lab
        </button>
      </div>

      {tab === "typing" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="space-y-4 p-5 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-1.5">
                {([60, 180, 300] as const).map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => startOrResetTyping(sec)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      durationOpt === sec
                        ? "bg-brand-600 text-white"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {sec / 60} Min
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {passages.map((p: any, i: number) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setPassageIdx(i);
                      startOrResetTyping(durationOpt);
                    }}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                      passageIdx === i
                        ? "bg-brand-600 text-white"
                        : "bg-slate-100 text-[#64748B]"
                    }`}
                  >
                    {p.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-[#F7F8FC] p-3 text-center ring-1 ring-[#E8EAF2]">
                <p className="text-[11px] text-[#64748B]">Time Left</p>
                <p className="text-lg font-bold text-[#172033]">
                  <Clock className="mr-1 inline h-4 w-4 text-brand-600" />
                  {Math.floor(secondsLeft / 60)}:{(secondsLeft % 60).toString().padStart(2, "0")}
                </p>
              </div>
              <div className="rounded-xl bg-[#F7F8FC] p-3 text-center ring-1 ring-[#E8EAF2]">
                <p className="text-[11px] text-[#64748B]">Live WPM</p>
                <p className="text-lg font-bold text-brand-700">{liveWpm}</p>
              </div>
              <div className="rounded-xl bg-[#F7F8FC] p-3 text-center ring-1 ring-[#E8EAF2]">
                <p className="text-[11px] text-[#64748B]">Accuracy</p>
                <p className="text-lg font-bold text-emerald-700">{liveAccuracy}%</p>
              </div>
            </div>

            <div className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-4 font-mono text-sm leading-relaxed">
              {targetText.split("").map((ch, idx) => {
                let cls = "text-[#64748B]";
                if (idx < typedText.length) {
                  cls =
                    typedText[idx] === ch
                      ? "bg-emerald-100/70 text-emerald-700"
                      : "bg-rose-200/80 text-rose-700";
                } else if (idx === typedText.length) {
                  cls = "border-b-2 border-brand-600 text-[#172033]";
                }
                return (
                  <span key={idx} className={cls}>
                    {ch}
                  </span>
                );
              })}
            </div>

            <textarea
              rows={4}
              value={typedText}
              disabled={secondsLeft === 0}
              onChange={(e) => handleTypingChange(e.target.value)}
              placeholder="Start typing the passage above — the timer starts automatically on your first keystroke..."
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-sm text-[#172033] focus:border-brand-500 focus:outline-none"
            />

            <div className="flex flex-wrap justify-between gap-2">
              <button
                type="button"
                onClick={() => startOrResetTyping(durationOpt)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8EAF2] px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-[#F7F8FC]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Test
              </button>
              <button
                type="button"
                disabled={typedText.length < 10}
                onClick={saveTypingResult}
                className="rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700 disabled:opacity-40"
              >
                Finish & Save WPM
              </button>
            </div>

            {typingSaved && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900">
                <CheckCircle2 className="h-4 w-4" />
                Saved: {typingSaved.wpm} WPM at {typingSaved.accuracy_pct}% accuracy!
              </div>
            )}
          </Card>

          <Card className="p-5 lg:col-span-4">
            <h3 className="text-sm font-bold text-[#172033]">Typing Improvement History</h3>
            <div className="mt-3 space-y-2">
              {typingHistory.length === 0 ? (
                <p className="text-xs text-[#64748B]">
                  Complete a 1m, 3m, or 5m typing test to build your WPM history.
                </p>
              ) : (
                typingHistory.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center justify-between rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] px-3 py-2 text-xs"
                  >
                    <div>
                      <p className="font-bold text-[#172033]">{t.wpm} WPM</p>
                      <p className="text-[10px] text-[#64748B]">
                        {t.duration_sec / 60}m • {t.prompt_title}
                      </p>
                    </div>
                    <span className="font-semibold text-emerald-700">{t.accuracy_pct}%</span>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      )}

      {tab === "email" && activeScenario && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            {scenarios.map((sc: any, i: number) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setScenarioIdx(i);
                  setEmailEval(null);
                  setShowSampleEmail(false);
                }}
                className={`w-full rounded-xl border p-3.5 text-left transition ${
                  scenarioIdx === i
                    ? "border-brand-600 bg-brand-50/70 ring-1 ring-brand-600"
                    : "border-[#E8EAF2] bg-white hover:bg-[#F7F8FC]"
                }`}
              >
                <p className="text-sm font-bold text-[#172033]">{sc.title}</p>
                <p className="mt-1 text-xs text-[#64748B]">{sc.prompt}</p>
              </button>
            ))}
          </div>

          <Card className="space-y-4 p-5 lg:col-span-8">
            <h2 className="text-base font-bold text-[#172033]">{activeScenario.title}</h2>
            <p className="text-sm text-slate-700">{activeScenario.prompt}</p>
            <TanglishBox title="Email Etiquette Checklist" text={activeScenario.tanglish} />

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Subject Line
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Write a clear, concise subject line..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#172033] focus:border-brand-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Email Body
                </label>
                <textarea
                  rows={7}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Dear Hiring Manager,&#10;&#10;Write your structured email here..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#172033] focus:border-brand-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setShowSampleEmail((v) => !v)}
                className="rounded-xl border border-[#E8EAF2] px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-[#F7F8FC]"
              >
                {showSampleEmail ? "Hide Benchmark Email" : "Show Benchmark Example"}
              </button>
              <button
                type="button"
                disabled={body.trim().length < 10}
                onClick={handleEvaluateEmail}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700 disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" />
                Evaluate Email Quality
              </button>
            </div>

            {showSampleEmail && (
              <div className="rounded-xl border border-brand-200 bg-brand-50/50 p-4 text-xs">
                <p className="font-bold text-brand-900">
                  Subject: {activeScenario.sample_subject}
                </p>
                <pre className="mt-2 whitespace-pre-wrap font-sans text-slate-800">
                  {activeScenario.sample_body}
                </pre>
              </div>
            )}

            {emailEval && (
              <div className="space-y-3 rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-4 text-xs">
                <p className="text-sm font-bold text-[#172033]">
                  Email Evaluation — Overall {emailEval.overall_score}/100
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {[
                    ["Tone", emailEval.tone_score],
                    ["Clarity", emailEval.clarity_score],
                    ["Grammar", emailEval.grammar_score],
                    ["Structure", emailEval.structure_score],
                  ].map(([lbl, val]) => (
                    <div key={String(lbl)} className="rounded-xl bg-white p-2.5 ring-1 ring-[#E8EAF2]">
                      <p className="text-[#64748B]">{lbl}</p>
                      <p className="mt-0.5 mb-1 text-base font-bold text-[#172033]">{val}</p>
                      <ProgressBar value={Number(val)} />
                    </div>
                  ))}
                </div>
                <ul className="list-disc space-y-1 pl-4 text-slate-700">
                  {emailEval.tips.map((t: string, i: number) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </div>
            )}

            {emailHistory.length > 0 && (
              <div className="border-t border-slate-100 pt-3">
                <p className="text-xs font-bold text-slate-700">
                  Recent Evaluated Emails ({emailHistory.length})
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {emailHistory.slice(0, 4).map((eh) => (
                    <span
                      key={eh.id}
                      className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] text-slate-700"
                    >
                      {eh.scenario_title}: <strong>{eh.overall_score}</strong>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
};
