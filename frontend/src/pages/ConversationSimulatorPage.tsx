import React, { useEffect, useState } from "react";
import { MessageCircle, Mic, RotateCcw, Send, Square, Users } from "lucide-react";
import {
  Card,
  ErrorBanner,
  SectionHeader,
  SpeakAloudButton,
  TanglishBox,
} from "../components/CommonUI";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../lib/api";

interface ChatTurn {
  speaker: "partner" | "learner";
  text: string;
  feedback?: any;
}

export const ConversationSimulatorPage: React.FC = () => {
  const { activeProfile } = useAuth();
  const [personas, setPersonas] = useState<any[]>([]);
  const [activeSession, setActiveSession] = useState<any | null>(null);
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [inputMsg, setInputMsg] = useState("");
  const [sending, setSending] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [finalScore, setFinalScore] = useState<number | null>(null);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const SpeechRec =
    typeof window !== "undefined"
      ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      : null;

  useEffect(() => {
    if (!activeProfile) return;
    apiFetch<any[]>("/api/conversations/personas")
      .then(setPersonas)
      .catch((err) => setError(err.message));
  }, [activeProfile]);

  const startConversation = async (personaKey: string) => {
    setError(null);
    setIsComplete(false);
    setFinalScore(null);
    try {
      const res = await apiFetch<any>("/api/conversations/start", {
        method: "POST",
        body: JSON.stringify({ persona: personaKey }),
      });
      setActiveSession(res);
      setTurns([{ speaker: "partner", text: res.opening_message }]);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const sendTurn = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!activeSession || !inputMsg.trim() || sending || isComplete) return;
    const text = inputMsg.trim();
    setSending(true);
    setError(null);
    try {
      const res = await apiFetch<any>(`/api/conversations/${activeSession.session_id}/turn`, {
        method: "POST",
        body: JSON.stringify({ message: text, duration_sec: 20 }),
      });
      setTurns((prev) => [
        ...prev,
        { speaker: "learner", text, feedback: res.turn_feedback },
        { speaker: "partner", text: res.partner_reply },
      ]);
      setInputMsg("");
      if (res.is_complete) {
        setIsComplete(true);
        setFinalScore(res.session_score);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  const captureVoice = () => {
    if (!SpeechRec) return;
    const rec = new SpeechRec();
    rec.lang = "en-IN";
    rec.interimResults = false;
    setListening(true);
    rec.onresult = (e: any) => {
      const said = e.results?.[0]?.[0]?.transcript || "";
      setInputMsg((prev) => (prev ? `${prev.trim()} ${said}` : said));
      setListening(false);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Real Conversation Simulator"
        subtitle="Practice unscripted multi-turn workplace conversations with HR, Interviewers, Managers, Colleagues, Customers, Team Leaders, and Recruiters."
        badge="7 Personas"
      />

      {error && <ErrorBanner message={error} />}

      {!activeSession ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {personas.map((p) => (
            <Card key={p.key} interactive className="flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-brand-700">
                  <Users className="h-4 w-4" />
                  <span>{p.partner_name}</span>
                </div>
                <h2 className="mt-1.5 text-base font-bold text-[#172033]">{p.title}</h2>
                <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                  {p.tanglish_context}
                </p>
              </div>
              <button
                type="button"
                onClick={() => startConversation(p.key)}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-700 active:scale-[0.98]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Start Conversation
              </button>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wide text-brand-700">
                Live Dialogue • {activeSession.partner_name}
              </span>
              <h2 className="text-base font-bold text-[#172033]">{activeSession.title}</h2>
            </div>
            <button
              type="button"
              onClick={() => setActiveSession(null)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8EAF2] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#F7F8FC]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Switch Partner
            </button>
          </div>

          <TanglishBox title="Situation Context" text={activeSession.tanglish_context} />

          <div className="max-h-[430px] space-y-3 overflow-y-auto rounded-2xl border border-[#E8EAF2] bg-[#F7F8FC] p-4">
            {turns.map((t, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${t.speaker === "learner" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                    t.speaker === "learner"
                      ? "bg-brand-600 text-white shadow-sm"
                      : "border border-[#E8EAF2] bg-white text-[#172033] shadow-soft"
                  }`}
                >
                  <div className="mb-1 flex items-center justify-between gap-3 text-[10px] font-bold uppercase opacity-80">
                    <span>{t.speaker === "learner" ? activeProfile?.name : activeSession.partner_name}</span>
                    {t.speaker === "partner" && <SpeakAloudButton text={t.text} label="Hear" />}
                  </div>
                  <p className="leading-relaxed">{t.text}</p>
                </div>

                {t.speaker === "learner" && t.feedback && (
                  <div className="mt-1.5 max-w-[85%] rounded-xl border border-[#E8EAF2] bg-white px-3.5 py-2 text-[11px] text-slate-700">
                    <span className="font-bold text-brand-700">
                      Turn Score: {t.feedback.scores.overall}/100
                    </span>
                    {t.feedback.improved_version && (
                      <p className="mt-0.5">
                        <span className="font-semibold">Natural Upgrade: </span>
                        {t.feedback.improved_version}
                      </p>
                    )}
                    {t.feedback.grammar_issues?.length > 0 && (
                      <p className="mt-0.5 text-rose-700">
                        Mistake logged: {t.feedback.grammar_issues[0].title}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {isComplete ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <div>
                <p className="text-sm font-bold text-emerald-900">
                  Conversation Complete — Average Quality Score: {finalScore}/100
                </p>
                <p className="text-xs text-emerald-800">
                  Any detected grammar mistakes were saved to your Mistake Notebook for targeted revision.
                </p>
              </div>
              <button
                type="button"
                onClick={() => startConversation(activeSession.persona)}
                className="rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700"
              >
                Practice Again
              </button>
            </div>
          ) : (
            <form onSubmit={sendTurn} className="space-y-2.5">
              <textarea
                rows={3}
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                placeholder="Type or speak your natural response (no fixed choices — answer in your own words)..."
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#172033] focus:border-brand-500 focus:outline-none"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                {SpeechRec ? (
                  <button
                    type="button"
                    onClick={captureVoice}
                    disabled={listening}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8EAF2] bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-[#F7F8FC]"
                  >
                    {listening ? (
                      <Square className="h-3.5 w-3.5 animate-pulse text-rose-600" />
                    ) : (
                      <Mic className="h-3.5 w-3.5 text-brand-600" />
                    )}
                    {listening ? "Listening..." : "Speak Reply"}
                  </button>
                ) : (
                  <span className="text-xs text-slate-400">Type your response freely</span>
                )}
                <button
                  type="submit"
                  disabled={sending || !inputMsg.trim()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700 disabled:opacity-40"
                >
                  <Send className="h-3.5 w-3.5" />
                  {sending ? "Replying..." : "Send Reply"}
                </button>
              </div>
            </form>
          )}
        </Card>
      )}
    </div>
  );
};
