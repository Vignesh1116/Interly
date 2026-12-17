import React, { useState } from "react";
import { RotateCcw, Sparkles, Wand2 } from "lucide-react";
import {
  Card,
  SectionHeader,
  SpeakAloudButton,
  TanglishBox,
} from "../components/CommonUI";
import { SpeakingRecorder } from "../components/SpeakingRecorder";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../lib/api";

type LabTab = "patterns" | "rearrange" | "errors" | "expand" | "situations" | "paragraph";

export const SentenceLabPage: React.FC = () => {
  const { contentOverview, refreshContent } = useAuth();
  const [tab, setTab] = useState<LabTab>("patterns");
  const [drillIdx, setDrillIdx] = useState(0);
  const [reduceTanglish, setReduceTanglish] = useState<boolean>(
    contentOverview?.adaptive_state?.teaching_style === "english_primary"
  );
  const [sitIdx, setSitIdx] = useState(0);
  const [paraIdx, setParaIdx] = useState(0);

  const [rearrIdx, setRearrIdx] = useState(0);
  const [chosenTokens, setChosenTokens] = useState<number[]>([]);
  const [rearrFeedback, setRearrFeedback] = useState<string | null>(null);

  const [errInputs, setErrInputs] = useState<Record<string, string>>({});
  const [errChecked, setErrChecked] = useState<Record<string, boolean>>({});
  const [expIdx, setExpIdx] = useState(0);

  if (!contentOverview) {
    return <div className="h-64 animate-pulse rounded-2xl bg-[#F0EEFF]" />;
  }

  const lab = contentOverview.sentence_lab;
  const currentDrill = lab.drills[drillIdx] || lab.drills[0];
  const currentPuzzle = lab.rearrangements[rearrIdx] || lab.rearrangements[0];
  const currentExp = lab.expansions[expIdx] || lab.expansions[0];

  const builtSentence = chosenTokens.map((i) => currentPuzzle.tokens[i]).join(" ");

  const checkRearrangement = async () => {
    const cleanBuilt = builtSentence.replace(/[?.!,]/g, "").trim().toLowerCase();
    const cleanTarget = currentPuzzle.answer.replace(/[?.!,]/g, "").trim().toLowerCase();
    if (cleanBuilt === cleanTarget) {
      setRearrFeedback("Correct! Natural English word order mastered.");
      await apiFetch("/api/progress", {
        method: "POST",
        body: JSON.stringify({
          module_slug: "sentence-formation-lab",
          lesson_slug: currentPuzzle.id,
          status: "completed",
          score: 100,
          time_spent_sec: 45,
        }),
      });
      await refreshContent();
    } else {
      setRearrFeedback(`Not quite — check subject + verb order. Target pattern: "${currentPuzzle.answer}"`);
    }
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Sentence Formation Master"
        subtitle="Construct sentences independently from simple statements to complex workplace paragraphs — gradually fading Tamil cues."
        badge="Independent Construction"
        right={
          <button
            type="button"
            onClick={() => setReduceTanglish((v) => !v)}
            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
              reduceTanglish
                ? "border-brand-600 bg-brand-50 text-brand-800"
                : "border-[#E8EAF2] bg-white text-slate-700 hover:bg-[#F7F8FC]"
            }`}
          >
            {reduceTanglish ? "English-First Mode (Tamil Hidden)" : "Tanglish Support: ON"}
          </button>
        }
      />

      <div className="flex flex-wrap gap-2 border-b border-[#E8EAF2] pb-3">
        {(
          [
            ["patterns", "Tamil-to-English Patterns"],
            ["rearrange", "Sentence Rearrangement"],
            ["errors", "Error Correction"],
            ["expand", "Expand Basic → Professional"],
            ["situations", "Situation Construction"],
            ["paragraph", "Independent Paragraph Writing"],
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

      {/* TAB 1: NATURAL PATTERNS */}
      {tab === "patterns" && currentDrill && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            {lab.drills.map((d: any, idx: number) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDrillIdx(idx)}
                className={`w-full rounded-xl border p-3.5 text-left transition ${
                  drillIdx === idx
                    ? "border-brand-600 bg-brand-50/70 ring-1 ring-brand-600"
                    : "border-[#E8EAF2] bg-white hover:bg-[#F7F8FC]"
                }`}
              >
                <p className="text-[10px] font-bold uppercase tracking-wide text-brand-700">
                  {d.category}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#172033]">"{d.tamil_thought}"</p>
              </button>
            ))}
          </div>

          <div className="space-y-4 lg:col-span-8">
            <Card className="space-y-4 p-5">
              <div>
                <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700">
                  {currentDrill.category}
                </span>
                <h2 className="mt-2 text-base font-bold text-[#172033]">
                  Thought Prompt: "{currentDrill.tamil_thought}"
                </h2>
              </div>

              <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3.5 text-xs">
                <p className="font-bold text-rose-800">âœ— Literal Translation Trap (Avoid)</p>
                <p className="mt-1 text-rose-900">{currentDrill.literal_trap}</p>
              </div>

              {!reduceTanglish && <TanglishBox title="Natural English Pattern" text={currentDrill.tanglish_tip} />}

              <SpeakingRecorder
                mode="sentence_lab"
                topicId={currentDrill.id}
                topicTitle={`${currentDrill.category}: ${currentDrill.tamil_thought}`}
                prompt={`Express naturally in English: "${currentDrill.tamil_thought}"`}
                defaultTargetSec={30}
                expectedKeywords={currentDrill.keywords}
              />

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-800">Natural Target Pattern</span>
                  <SpeakAloudButton text={currentDrill.natural_target} />
                </div>
                <p className="mt-1 text-sm font-medium text-[#172033]">{currentDrill.natural_target}</p>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* TAB 2: SENTENCE REARRANGEMENT */}
      {tab === "rearrange" && currentPuzzle && (
        <Card className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#172033]">Interactive Sentence Rearrangement</h2>
              <p className="text-xs text-[#64748B]">Tap the word chips in natural English order.</p>
            </div>
            <div className="flex gap-1.5">
              {lab.rearrangements.map((p: any, i: number) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setRearrIdx(i);
                    setChosenTokens([]);
                    setRearrFeedback(null);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    rearrIdx === i
                      ? "bg-brand-600 text-white"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  #{i + 1}
                </button>
              ))}
            </div>
          </div>

          {!reduceTanglish && <TanglishBox title="Context Clue" text={currentPuzzle.tanglish} />}

          <div className="min-h-[64px] rounded-xl border-2 border-dashed border-slate-300 bg-[#F7F8FC] p-3">
            {chosenTokens.length === 0 ? (
              <p className="text-xs text-slate-400">Tap words below to construct your sentence...</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {chosenTokens.map((tokIdx, pos) => (
                  <button
                    key={`${tokIdx}-${pos}`}
                    type="button"
                    onClick={() => setChosenTokens((prev) => prev.filter((_, p) => p !== pos))}
                    className="rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-brand-700"
                  >
                    {currentPuzzle.tokens[tokIdx]}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {currentPuzzle.tokens
              .map((word: string, origIdx: number) => ({ word, origIdx }))
              .sort((a: any, b: any) => a.word.localeCompare(b.word))
              .map(({ word, origIdx }: any) => {
                const used = chosenTokens.includes(origIdx);
                return (
                  <button
                    key={origIdx}
                    type="button"
                    disabled={used}
                    onClick={() => setChosenTokens((prev) => [...prev, origIdx])}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                      used
                        ? "border-[#E8EAF2] bg-slate-100 text-slate-400"
                        : "border-slate-300 bg-white text-slate-800 hover:border-brand-400 hover:bg-brand-50"
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                setChosenTokens([]);
                setRearrFeedback(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8EAF2] px-3 py-2 text-xs font-medium text-slate-700 hover:bg-[#F7F8FC]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
            <button
              type="button"
              onClick={checkRearrangement}
              className="rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700"
            >
              Check Sentence Order
            </button>
          </div>

          {rearrFeedback && (
            <div className="rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-xs font-medium text-brand-900">
              {rearrFeedback}
            </div>
          )}
        </Card>
      )}

      {/* TAB 3: ERROR CORRECTION */}
      {tab === "errors" && (
        <div className="space-y-4">
          {lab.error_corrections.map((item: any) => {
            const val = errInputs[item.id] ?? "";
            const checked = errChecked[item.id];
            return (
              <Card key={item.id} className="space-y-3 p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-rose-700">
                  Fix the Mistake
                </p>
                <p className="text-sm font-semibold text-[#172033]">"{item.wrong}"</p>
                {!reduceTanglish && (
                  <p className="text-xs text-amber-800">Tanglish Clue: {item.tanglish}</p>
                )}
                <input
                  type="text"
                  value={val}
                  onChange={(e) => setErrInputs((prev) => ({ ...prev, [item.id]: e.target.value }))}
                  placeholder="Type the corrected English sentence here..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#172033] focus:border-brand-500 focus:outline-none"
                />
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setErrChecked((prev) => ({ ...prev, [item.id]: true }))}
                    className="rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700"
                  >
                    Verify Correction
                  </button>
                  {checked && <SpeakAloudButton text={item.correct} label="Hear Correct Sentence" />}
                </div>
                {checked && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-900">
                    <span className="font-bold">Recommended Correction: </span>
                    {item.correct}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {/* TAB 4: EXPAND */}
      {tab === "expand" && currentExp && (
        <Card className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Wand2 className="h-4 w-4 text-brand-600" />
              <h2 className="text-base font-bold text-[#172033]">
                Expand Short Sentences into Professional Answers
              </h2>
            </div>
            <div className="flex gap-1.5">
              {lab.expansions.map((ex: any, i: number) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setExpIdx(i)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    expIdx === i
                      ? "bg-brand-600 text-white"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  Ex {i + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
              Basic Short Sentence
            </p>
            <p className="mt-1 text-base font-bold text-[#172033]">"{currentExp.basic}"</p>
            {!reduceTanglish && (
              <p className="mt-2 text-xs text-amber-900">
                <span className="font-semibold">Expansion Clue: </span>
                {currentExp.tanglish_hint}
              </p>
            )}
          </div>

          <SpeakingRecorder
            mode="sentence_lab"
            topicId={currentExp.id}
            topicTitle={`Expand: ${currentExp.basic}`}
            prompt={`Create your own detailed, professional version of: "${currentExp.basic}"`}
            defaultTargetSec={30}
          />

          <div className="rounded-xl border border-brand-200 bg-brand-50/50 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wide text-brand-900">
                <Sparkles className="mr-1 inline h-3.5 w-3.5" />
                Professional Benchmark Example
              </p>
              <SpeakAloudButton text={currentExp.improved} />
            </div>
            <p className="mt-1.5 text-sm text-slate-800">{currentExp.improved}</p>
          </div>
        </Card>
      )}

      {/* TAB 5: SITUATIONS */}
      {tab === "situations" && lab.situations && (
        <Card className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#172033]">
              Situation-Based Sentence Construction
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {lab.situations.map((s: any, i: number) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSitIdx(i)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    sitIdx === i
                      ? "bg-brand-600 text-white"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {s.tier === "foundational" ? "Foundational" : "Advanced"} #{i + 1}
                </button>
              ))}
            </div>
          </div>

          {lab.situations[sitIdx] && (
            <div className="space-y-4">
              <div className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-4">
                <span className="text-[11px] font-bold uppercase text-brand-700">
                  {lab.situations[sitIdx].tier} • {lab.situations[sitIdx].title}
                </span>
                <p className="mt-1.5 text-sm font-semibold text-[#172033]">
                  {lab.situations[sitIdx].situation}
                </p>
              </div>
              {!reduceTanglish && (
                <TanglishBox title="Construction Clue" text={lab.situations[sitIdx].tanglish_hint} />
              )}
              <SpeakingRecorder
                mode="sentence_lab"
                topicId={lab.situations[sitIdx].id}
                topicTitle={lab.situations[sitIdx].title}
                prompt={lab.situations[sitIdx].situation}
                defaultTargetSec={45}
              />
            </div>
          )}
        </Card>
      )}

      {/* TAB 6: INDEPENDENT PARAGRAPH WRITING */}
      {tab === "paragraph" && lab.paragraphs && (
        <Card className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#172033]">
              Independent Paragraph Writing
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {lab.paragraphs.map((p: any, i: number) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setParaIdx(i)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    paraIdx === i
                      ? "bg-brand-600 text-white"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  Prompt #{i + 1}
                </button>
              ))}
            </div>
          </div>

          {lab.paragraphs[paraIdx] && (
            <div className="space-y-4">
              <div className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-4">
                <h3 className="text-sm font-bold text-[#172033]">{lab.paragraphs[paraIdx].title}</h3>
                <p className="mt-1.5 text-sm text-slate-700">{lab.paragraphs[paraIdx].prompt}</p>
              </div>
              {!reduceTanglish && (
                <TanglishBox title="Paragraph Guide" text={lab.paragraphs[paraIdx].tanglish_hint} />
              )}
              <SpeakingRecorder
                mode="sentence_lab"
                topicId={lab.paragraphs[paraIdx].id}
                topicTitle={lab.paragraphs[paraIdx].title}
                prompt={lab.paragraphs[paraIdx].prompt}
                defaultTargetSec={120}
                frameworkMode={true}
                submitLabel="Analyze Paragraph & Log Mistakes"
              />
            </div>
          )}
        </Card>
      )}
    </div>
  );
};
