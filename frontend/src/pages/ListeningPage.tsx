import React, { useState } from "react";
import { CheckCircle2, Headphones, Volume2, XCircle } from "lucide-react";
import {
  Card,
  SectionHeader,
  SpeakAloudButton,
  TanglishBox,
} from "../components/CommonUI";
import { SpeakingRecorder } from "../components/SpeakingRecorder";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../lib/api";

type ListenTab = "comprehension" | "vocabulary" | "repeat" | "confused" | "stress";

export const ListeningPage: React.FC = () => {
  const { contentOverview, refreshContent } = useAuth();
  const [tab, setTab] = useState<ListenTab>("comprehension");
  const [selectedExIdx, setSelectedExIdx] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(0.95);
  const [showTranscript, setShowTranscript] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [checkedQuiz, setCheckedQuiz] = useState(false);
  const [playingDialogue, setPlayingDialogue] = useState(false);

  if (!contentOverview) {
    return <div className="h-64 animate-pulse rounded-2xl bg-[#F0EEFF]" />;
  }

  const { exercises, confused_words, stress_lessons, contextual_vocabulary } = contentOverview.listening;
  const activeEx = exercises[selectedExIdx] || exercises[0];
  const ttsSupported = typeof window !== "undefined" && "speechSynthesis" in window;

  const playDialogue = () => {
    if (!ttsSupported || !activeEx) return;
    window.speechSynthesis.cancel();
    setPlayingDialogue(true);
    const lines = activeEx.dialogue as { speaker: string; text: string }[];
    let idx = 0;
    const speakNext = () => {
      if (idx >= lines.length) {
        setPlayingDialogue(false);
        return;
      }
      const utter = new SpeechSynthesisUtterance(lines[idx].text);
      utter.lang = "en-US";
      utter.rate = playbackSpeed;
      utter.pitch = idx % 2 === 0 ? 1.0 : 1.12;
      utter.onend = () => {
        idx += 1;
        speakNext();
      };
      utter.onerror = () => setPlayingDialogue(false);
      window.speechSynthesis.speak(utter);
    };
    speakNext();
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Listening & Contextual Vocabulary"
        subtitle="Train active listening across different speaking speeds, learn workplace & interview expressions in real context, and practice stress patterns."
      />

      {!ttsSupported && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
          Browser speech synthesis is unavailable here. Use the Transcript fallback toggle on each dialogue to practice reading and answering.
        </div>
      )}

      <div className="flex flex-wrap gap-2 border-b border-[#E8EAF2] pb-3">
        {(
          [
            ["comprehension", "Listen & Understand"],
            ["vocabulary", "Contextual Vocabulary"],
            ["repeat", "Listen & Repeat"],
            ["confused", "Confused Words"],
            ["stress", "Word & Sentence Stress"],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              tab === k
                ? "bg-brand-600 text-white shadow-sm"
                : "bg-white text-slate-700 ring-1 ring-[#E8EAF2] hover:bg-[#F7F8FC]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* TAB 1: LISTEN & UNDERSTAND */}
      {tab === "comprehension" && activeEx && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            {exercises.map((ex: any, i: number) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => {
                  setSelectedExIdx(i);
                  setSelectedAnswers({});
                  setCheckedQuiz(false);
                  setShowTranscript(false);
                }}
                className={`w-full rounded-xl border p-3.5 text-left transition ${
                  selectedExIdx === i
                    ? "border-brand-600 bg-brand-50/70 ring-1 ring-brand-600"
                    : "border-[#E8EAF2] bg-white hover:bg-[#F7F8FC]"
                }`}
              >
                <span className="text-[10px] font-bold uppercase tracking-wide text-brand-700">
                  {ex.category}
                </span>
                <p className="mt-1 text-sm font-bold text-[#172033]">{ex.title}</p>
              </button>
            ))}
          </div>

          <div className="space-y-4 lg:col-span-8">
            <Card className="space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <span className="text-xs font-semibold text-brand-700">{activeEx.category}</span>
                  <h2 className="text-lg font-bold text-[#172033]">{activeEx.title}</h2>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-0.5 text-xs font-medium">
                    {[
                      [0.78, "0.8x Slow"],
                      [0.95, "1.0x Normal"],
                      [1.18, "1.2x Fast"],
                    ].map(([spd, lbl]) => (
                      <button
                        key={String(spd)}
                        type="button"
                        onClick={() => setPlaybackSpeed(spd as number)}
                        className={`rounded-lg px-2.5 py-1 transition ${
                          playbackSpeed === spd
                            ? "bg-white font-semibold text-brand-700 shadow-sm"
                            : "text-[#64748B]"
                        }`}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                  {ttsSupported && (
                    <button
                      type="button"
                      onClick={playDialogue}
                      className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700"
                    >
                      <Volume2 className={`h-4 w-4 ${playingDialogue ? "animate-pulse" : ""}`} />
                      {playingDialogue ? "Playing..." : "Play Audio"}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowTranscript((v) => !v)}
                    className="rounded-xl border border-[#E8EAF2] px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-[#F7F8FC]"
                  >
                    {showTranscript ? "Hide Transcript" : "Show Transcript"}
                  </button>
                </div>
              </div>

              <TanglishBox text={activeEx.tanglish_tip} />

              {showTranscript && (
                <div className="space-y-2 rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-4">
                  {activeEx.dialogue.map((line: any, i: number) => (
                    <div key={i} className="text-xs leading-relaxed">
                      <span className="font-bold text-navy-900">{line.speaker}: </span>
                      <span className="text-slate-700">{line.text}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="space-y-3 pt-2">
                <h3 className="text-sm font-bold text-[#172033]">Comprehension Check</h3>
                {activeEx.questions.map((q: any, qIdx: number) => (
                  <div key={qIdx} className="rounded-xl border border-[#E8EAF2] p-4">
                    <p className="text-sm font-semibold text-[#172033]">
                      {qIdx + 1}. {q.q}
                    </p>
                    <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                      {q.options.map((opt: string) => {
                        const chosen = selectedAnswers[qIdx] === opt;
                        const isCorrect = checkedQuiz && opt === q.answer;
                        const isWrong = checkedQuiz && chosen && opt !== q.answer;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setSelectedAnswers((prev) => ({ ...prev, [qIdx]: opt }))}
                            className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition ${
                              isCorrect
                                ? "border-emerald-500 bg-emerald-50 font-semibold text-emerald-900"
                                : isWrong
                                ? "border-rose-400 bg-rose-50 text-rose-900"
                                : chosen
                                ? "border-brand-600 bg-brand-50 font-semibold text-brand-900"
                                : "border-[#E8EAF2] bg-white text-slate-700 hover:bg-[#F7F8FC]"
                            }`}
                          >
                            <span>{opt}</span>
                            {isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                            {isWrong && <XCircle className="h-4 w-4 text-rose-600" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={async () => {
                    setCheckedQuiz(true);
                    const total = activeEx.questions.length;
                    const correct = activeEx.questions.filter((q: any, i: number) => selectedAnswers[i] === q.answer).length;
                    const pct = Math.round((correct / Math.max(1, total)) * 100);
                    await apiFetch("/api/progress", {
                      method: "POST",
                      body: JSON.stringify({
                        module_slug: "listening-pronunciation",
                        lesson_slug: activeEx.id,
                        status: "completed",
                        score: pct,
                        time_spent_sec: 60,
                      }),
                    }).catch(() => {});
                    await refreshContent();
                  }}
                  className="rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700"
                >
                  Check Listening Answers
                </button>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* TAB 2: CONTEXTUAL VOCABULARY */}
      {tab === "vocabulary" && contextual_vocabulary && (
        <div className="space-y-5">
          {contextual_vocabulary.map((group: any) => (
            <Card key={group.category} className="space-y-3 p-5">
              <h2 className="text-base font-bold text-[#172033]">{group.category}</h2>
              <div className="grid gap-3 md:grid-cols-3">
                {group.items.map((item: any) => (
                  <div
                    key={item.word}
                    className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-4 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-navy-900">{item.word}</span>
                      <SpeakAloudButton text={item.context_sentence} rate={playbackSpeed} label="Hear" />
                    </div>
                    <p className="mt-1 text-[#64748B]">{item.meaning}</p>
                    <p className="mt-2 rounded-lg bg-white p-2.5 font-medium text-slate-800 ring-1 ring-[#E8EAF2]">
                      "{item.context_sentence}"
                    </p>
                    <p className="mt-2 font-medium text-amber-800">
                      Tanglish: {item.tanglish}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* TAB 3: LISTEN & REPEAT */}
      {tab === "repeat" && (
        <Card className="space-y-4 p-5">
          <div className="flex items-center gap-2">
            <Headphones className="h-5 w-5 text-brand-600" />
            <h2 className="text-base font-bold text-[#172033]">
              Listen & Repeat Pronunciation Drill
            </h2>
          </div>
          <p className="text-xs text-[#64748B]">
            Play each workplace sentence, imitate the rhythm and pause pattern, and record your repeat below. Phonetic pronunciation scoring requires an external speech coach and is not fabricated here.
          </p>
          <div className="space-y-2">
            {[
              "I completely understand your concern, and I will resolve this right away.",
              "Could you please verify your date of birth and policy number for security?",
              "Although I am a fresher, I adapt quickly and communicate clearly.",
            ].map((line, i) => (
              <div
                key={i}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] px-4 py-3"
              >
                <span className="text-sm font-medium text-[#172033]">{line}</span>
                <SpeakAloudButton text={line} rate={playbackSpeed} label="Play Sentence" />
              </div>
            ))}
          </div>
          <SpeakingRecorder
            mode="fluency"
            topicId="listen-repeat"
            topicTitle="Listen & Repeat Workplace Sentences"
            prompt="Repeat the sentences aloud clearly at a steady pace."
            defaultTargetSec={30}
          />
        </Card>
      )}

      {/* TAB 4: CONFUSED WORDS */}
      {tab === "confused" && (
        <div className="grid gap-4 md:grid-cols-2">
          {confused_words.map((cw: any) => (
            <Card key={cw.pair} interactive className="space-y-2.5 p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-[#172033]">{cw.pair}</h3>
                <SpeakAloudButton text={cw.pair.replace("vs", "versus")} label="Hear Pair" />
              </div>
              <p className="text-xs text-slate-700">{cw.meaning_1}</p>
              <p className="text-xs text-slate-700">{cw.meaning_2}</p>
              <div className="rounded-xl bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900">
                Tanglish: {cw.tanglish}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* TAB 5: STRESS */}
      {tab === "stress" && (
        <div className="space-y-4">
          {stress_lessons.map((sl: any, i: number) => (
            <Card key={i} className="space-y-3 p-5">
              <h3 className="text-base font-bold text-[#172033]">{sl.title}</h3>
              <p className="text-sm text-slate-700">{sl.rule}</p>
              <TanglishBox text={sl.tanglish} />
              <div className="space-y-2">
                {sl.examples.map((ex: string, j: number) => (
                  <div
                    key={j}
                    className="flex items-center justify-between rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] px-3.5 py-2.5 text-xs font-medium text-[#172033]"
                  >
                    <span>{ex}</span>
                    <SpeakAloudButton text={ex.toLowerCase()} rate={0.88} label="Hear" />
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
