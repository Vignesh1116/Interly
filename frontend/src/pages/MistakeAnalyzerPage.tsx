import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  BookMarked,
  CheckCircle2,
  Mic,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Square,
} from "lucide-react";
import {
  Card,
  EmptyState,
  ErrorBanner,
  SectionHeader,
  SpeakAloudButton,
  SuccessBanner,
  TanglishBox,
} from "../components/CommonUI";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../lib/api";

export const MistakeAnalyzerPage: React.FC = () => {
  const { activeProfile } = useAuth();
  const [tab, setTab] = useState<"analyzer" | "notebook" | "revision">("analyzer");
  const [inputSentence, setInputSentence] = useState("");
  const [listeningVoice, setListeningVoice] = useState(false);
  const [analysis, setAnalysis] = useState<any | null>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [revision, setRevision] = useState<any | null>(null);
  const [miniAnswers, setMiniAnswers] = useState<Record<string, string>>({});
  const [revAnswers, setRevAnswers] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const SpeechRec =
    typeof window !== "undefined"
      ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      : null;

  const loadNotebookAndRevision = async () => {
    try {
      const [h, r] = await Promise.all([
        apiFetch<any[]>("/api/mistakes/history"),
        apiFetch<any>("/api/mistakes/revision-quiz"),
      ]);
      setHistory(h);
      setRevision(r);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (activeProfile) loadNotebookAndRevision();
  }, [activeProfile]);

  const handleAnalyze = async () => {
    if (inputSentence.trim().length < 2) {
      setError("Write or speak at least one sentence to analyze.");
      return;
    }
    setBusy(true);
    setError(null);
    setMsg(null);
    setMiniAnswers({});
    try {
      const res = await apiFetch("/api/mistakes/analyze", {
        method: "POST",
        body: JSON.stringify({ text: inputSentence, source_mode: "analyzer" }),
      });
      setAnalysis(res);
      await loadNotebookAndRevision();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleVoiceCapture = () => {
    if (!SpeechRec) return;
    const rec = new SpeechRec();
    rec.lang = "en-IN";
    rec.interimResults = false;
    setListeningVoice(true);
    rec.onresult = (e: any) => {
      const said = e.results?.[0]?.[0]?.transcript || "";
      setInputSentence((prev) => (prev ? `${prev.trim()} ${said}` : said));
      setListeningVoice(false);
    };
    rec.onerror = () => setListeningVoice(false);
    rec.onend = () => setListeningVoice(false);
    rec.start();
  };

  const markMastered = async (id: number) => {
    await apiFetch(`/api/mistakes/${id}/master`, { method: "POST" });
    setMsg("Mistake marked as mastered. Keep practicing to make it permanent!");
    await loadNotebookAndRevision();
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Personal Grammar Mistake Analyzer"
        subtitle="Understand every mistake deeply — original vs corrected sentence, grammar rule, Tanglish explanation, 3 natural examples, and targeted revision drills."
        badge={`${history.length} Active Patterns`}
      />

      {error && <ErrorBanner message={error} />}
      {msg && <SuccessBanner message={msg} />}

      <div className="flex flex-wrap gap-2 border-b border-[#E8EAF2] pb-3">
        {[
          ["analyzer", "Analyze Any Sentence", <Sparkles className="h-4 w-4" />],
          ["notebook", `Mistake Notebook (${history.length})`, <BookMarked className="h-4 w-4" />],
          ["revision", "Targeted Revision Drills", <RefreshCw className="h-4 w-4" />],
        ].map(([k, label, icon]: any) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              tab === k
                ? "bg-brand-600 text-white shadow-sm"
                : "bg-white text-slate-700 ring-1 ring-[#E8EAF2] hover:bg-[#F7F8FC]"
            }`}
          >
            {icon}
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: ANALYZER */}
      {tab === "analyzer" && (
        <div className="space-y-5">
          <Card className="space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-[#172033]">
                  Write or Speak Any Sentence(s)
                </h2>
                <p className="text-xs text-[#64748B]">
                  Checks tense, helping verbs, subject-verb agreement, articles, prepositions, word order, vocabulary, incomplete clauses, and unnatural expressions.
                </p>
              </div>
              {SpeechRec && (
                <button
                  type="button"
                  onClick={handleVoiceCapture}
                  disabled={listeningVoice}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-700"
                >
                  {listeningVoice ? <Square className="h-3.5 w-3.5 animate-pulse" /> : <Mic className="h-3.5 w-3.5" />}
                  {listeningVoice ? "Listening..." : "Speak Sentence"}
                </button>
              )}
            </div>

            <textarea
              rows={4}
              value={inputSentence}
              onChange={(e) => setInputSentence(e.target.value)}
              placeholder="Example to try: Myself Vignesh and I am having two years experience. Yesterday I didn't went to the office and we discussed about the informations."
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#172033] focus:border-brand-500 focus:outline-none"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setInputSentence("");
                  setAnalysis(null);
                  setMiniAnswers({});
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8EAF2] px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-[#F7F8FC]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Retry / Clear
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={handleAnalyze}
                className="rounded-xl bg-brand-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-brand-700 disabled:opacity-50"
              >
                {busy ? "Analyzing..." : "Analyze Mistakes Deeply"}
              </button>
            </div>
          </Card>

          {analysis && (
            <div className="space-y-4">
              {analysis.is_clean ? (
                <Card className="border-emerald-200 bg-emerald-50/50 p-5">
                  <div className="flex items-center gap-2 text-emerald-800">
                    <CheckCircle2 className="h-5 w-5" />
                    <h3 className="text-base font-bold">No Common Rule Violations Detected</h3>
                  </div>
                  <p className="mt-1 text-sm text-slate-700">
                    Clean version: <span className="font-semibold">"{analysis.corrected_text}"</span>
                  </p>
                </Card>
              ) : (
                <>
                  <Card className="border-brand-200 bg-brand-50/40 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-bold uppercase tracking-wide text-brand-900">
                        Corrected Full Version ({analysis.mistake_count} mistake{analysis.mistake_count > 1 ? "s" : ""} found & saved to Notebook)
                      </p>
                      <SpeakAloudButton text={analysis.corrected_text} label="Hear Corrected Version" />
                    </div>
                    <p className="mt-1.5 text-base font-semibold text-[#172033]">
                      {analysis.corrected_text}
                    </p>
                  </Card>

                  {analysis.mistakes_found.map((m: any, idx: number) => {
                    const ex = m.similar_exercise;
                    const chosen = miniAnswers[m.rule_key];
                    return (
                      <Card key={m.rule_key} className="space-y-4 p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                          <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-bold uppercase text-rose-700 ring-1 ring-rose-200">
                            Mistake #{idx + 1} • {m.category.replace("_", " ")}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setInputSentence(m.original_sentence);
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:underline"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Retry This Sentence
                          </button>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                          <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3 text-xs">
                            <p className="font-bold text-rose-800">1. Your Original Sentence</p>
                            <p className="mt-1 text-sm text-[#172033]">{m.original_sentence}</p>
                          </div>
                          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-xs">
                            <p className="font-bold text-emerald-800">2. Corrected Sentence</p>
                            <p className="mt-1 text-sm font-semibold text-[#172033]">
                              {m.corrected_sentence}
                            </p>
                          </div>
                        </div>

                        <div className="grid gap-3 text-xs md:grid-cols-3">
                          <div className="rounded-xl bg-[#F7F8FC] p-3 ring-1 ring-[#E8EAF2]">
                            <p className="font-bold text-slate-700">3. Exact Mistake</p>
                            <p className="mt-1 text-[#172033]">{m.exact_mistake}</p>
                          </div>
                          <div className="rounded-xl bg-[#F7F8FC] p-3 ring-1 ring-[#E8EAF2]">
                            <p className="font-bold text-slate-700">4. Why It Is Wrong</p>
                            <p className="mt-1 text-slate-700">{m.why_wrong}</p>
                          </div>
                          <div className="rounded-xl bg-[#F7F8FC] p-3 ring-1 ring-[#E8EAF2]">
                            <p className="font-bold text-slate-700">5. Correct Grammar Rule</p>
                            <p className="mt-1 font-medium text-brand-900">{m.grammar_rule}</p>
                          </div>
                        </div>

                        <TanglishBox title="6. Tanglish Explanation" text={m.tanglish_explanation} />

                        <div className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-3.5 text-xs">
                          <p className="font-bold text-slate-800">7. Three Natural Examples</p>
                          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-700">
                            {m.three_natural_examples.map((exLine: string, i: number) => (
                              <li key={i}>{exLine}</li>
                            ))}
                          </ul>
                        </div>

                        {ex && (
                          <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-3.5 text-xs">
                            <p className="font-bold text-indigo-950">
                              8. Similar Practice Exercise: {ex.prompt}
                            </p>
                            <div className="mt-2 grid gap-2 sm:grid-cols-2">
                              {ex.options.map((opt: string) => {
                                const isChosen = chosen === opt;
                                const isRight = chosen && opt === ex.correct_answer;
                                const isWrong = isChosen && opt !== ex.correct_answer;
                                return (
                                  <button
                                    key={opt}
                                    type="button"
                                    onClick={() => setMiniAnswers((p) => ({ ...p, [m.rule_key]: opt }))}
                                    className={`rounded-xl border px-3 py-2 text-left transition ${
                                      isRight
                                        ? "border-emerald-500 bg-emerald-50 font-semibold text-emerald-900"
                                        : isWrong
                                        ? "border-rose-400 bg-rose-50 text-rose-900"
                                        : "border-[#E8EAF2] bg-white hover:bg-[#F7F8FC]"
                                    }`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </Card>
                    );
                  })}
                </>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: NOTEBOOK */}
      {tab === "notebook" && (
        <div className="space-y-3">
          {history.length === 0 ? (
            <EmptyState
              title="Your Mistake Notebook is empty"
              description="Any grammar or phrasing mistake you make across Speaking, Sentence Lab, Interviews, or the Analyzer is automatically tracked here."
            />
          ) : (
            history.map((item) => (
              <Card key={item.id} className="space-y-3 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        item.occurrence_count >= 2
                          ? "bg-amber-100 text-amber-900"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {item.occurrence_count >= 2 && <AlertTriangle className="h-3 w-3" />}
                      Seen {item.occurrence_count}x
                    </span>
                    <span className="text-xs font-semibold uppercase text-brand-700">
                      {item.category.replace("_", " ")}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => markMastered(item.id)}
                    className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                  >
                    Mark Mastered
                  </button>
                </div>
                <p className="text-sm font-bold text-[#172033]">{item.exact_mistake}</p>
                <p className="text-xs text-[#64748B]">
                  <span className="font-semibold text-rose-700">Last seen:</span> "{item.original_sentence}" →{" "}
                  <span className="font-semibold text-emerald-700">"{item.corrected_sentence}"</span>
                </p>
                <p className="text-xs text-amber-900">Tanglish: {item.tanglish_explanation}</p>
              </Card>
            ))
          )}
        </div>
      )}

      {/* TAB 3: REVISION */}
      {tab === "revision" && (
        <div className="space-y-4">
          {!revision || (!revision.mistake_drills?.length && !revision.recommended_grammar_questions?.length) ? (
            <EmptyState
              title="No targeted revision drills yet"
              description="Analyze sentences or complete a speaking exercise so we can generate custom revision drills from your repeated mistakes."
            />
          ) : (
            <>
              {revision.mistake_drills?.map((d: any) => {
                const key = `rev-m-${d.mistake_id}`;
                const picked = revAnswers[key];
                return (
                  <Card key={key} className="space-y-3 p-5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold uppercase text-amber-800">
                        Targeted Drill (Repeated {d.occurrence_count}x)
                      </span>
                      <span className="text-[#64748B]">{d.category.replace("_", " ")}</span>
                    </div>
                    <p className="text-sm font-semibold text-[#172033]">{d.prompt}</p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {d.options?.map((opt: string) => {
                        const isRight = picked && opt === d.correct_answer;
                        const isWrong = picked === opt && opt !== d.correct_answer;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setRevAnswers((p) => ({ ...p, [key]: opt }))}
                            className={`rounded-xl border px-3 py-2 text-left text-xs ${
                              isRight
                                ? "border-emerald-500 bg-emerald-50 font-semibold"
                                : isWrong
                                ? "border-rose-400 bg-rose-50"
                                : "border-[#E8EAF2] bg-white hover:bg-[#F7F8FC]"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {picked && (
                      <p className="text-xs text-amber-900">
                        Rule: {d.rule} ({d.tanglish})
                      </p>
                    )}
                  </Card>
                );
              })}

              {revision.recommended_grammar_questions?.map((q: any) => {
                const key = `rev-g-${q.id}`;
                const picked = revAnswers[key];
                return (
                  <Card key={key} className="space-y-3 p-5">
                    <span className="text-[11px] font-bold uppercase text-brand-700">
                      Foundation Revision • {q.topic}
                    </span>
                    <p className="text-sm font-semibold text-[#172033]">{q.prompt}</p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {q.options.map((opt: string) => {
                        const isRight = picked && opt === q.correct_answer;
                        const isWrong = picked === opt && opt !== q.correct_answer;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setRevAnswers((p) => ({ ...p, [key]: opt }))}
                            className={`rounded-xl border px-3 py-2 text-left text-xs ${
                              isRight
                                ? "border-emerald-500 bg-emerald-50 font-semibold"
                                : isWrong
                                ? "border-rose-400 bg-rose-50"
                                : "border-[#E8EAF2] bg-white hover:bg-[#F7F8FC]"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {picked && <p className="text-xs text-slate-700">{q.explanation}</p>}
                  </Card>
                );
              })}
            </>
          )}
        </div>
      )}
    </div>
  );
};
