import React, { useEffect, useState } from "react";
import {
  Brain,
  CheckCircle2,
  Compass,
  History,
  Layers,
  Mic,
  Shuffle,
  Sparkles,
} from "lucide-react";
import {
  Card,
  EmptyState,
  SectionHeader,
  SpeakAloudButton,
  TanglishBox,
} from "../components/CommonUI";
import { SpeakingRecorder } from "../components/SpeakingRecorder";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../lib/api";

type CommTab = "think" | "own_topic" | "framework" | "fluency" | "history";

const PictureSceneGraphic: React.FC<{ sceneId: string }> = ({ sceneId }) => {
  if (sceneId === "scene-interview") {
    return (
      <svg viewBox="0 0 400 180" className="h-44 w-full rounded-xl border border-[#E8EAF2] bg-[#F7F8FC]">
        <rect x="0" y="135" width="400" height="45" fill="#cbd5e1" opacity="0.45" />
        <circle cx="340" cy="40" r="20" fill="#ffffff" stroke="#4f46e5" strokeWidth="3" />
        <line x1="340" y1="40" x2="340" y2="28" stroke="#4f46e5" strokeWidth="2.5" />
        <line x1="340" y1="40" x2="350" y2="44" stroke="#4f46e5" strokeWidth="2.5" />
        <text x="320" y="74" fontSize="10" fill="#64748b">9:55 AM</text>
        <circle cx="90" cy="65" r="16" fill="#4f46e5" />
        <rect x="70" y="85" width="40" height="50" rx="8" fill="#3730a3" />
        <rect x="100" y="96" width="22" height="28" rx="2" fill="#ffffff" stroke="#64748b" />
        <circle cx="170" cy="68" r="16" fill="#0f766e" />
        <rect x="150" y="88" width="40" height="47" rx="8" fill="#115e59" />
        <circle cx="275" cy="60" r="16" fill="#475569" />
        <rect x="255" y="80" width="40" height="55" rx="8" fill="#1e293b" />
        <rect x="242" y="92" width="16" height="22" rx="2" fill="#fef3c7" stroke="#d97706" />
      </svg>
    );
  }
  if (sceneId === "scene-team") {
    return (
      <svg viewBox="0 0 400 180" className="h-44 w-full rounded-xl border border-[#E8EAF2] bg-[#F7F8FC]">
        <rect x="120" y="18" width="160" height="82" rx="4" fill="#ffffff" stroke="#475569" strokeWidth="3" />
        <polyline points="138,80 168,58 198,66 238,38 265,45" fill="none" stroke="#4f46e5" strokeWidth="3" />
        <circle cx="80" cy="85" r="14" fill="#4f46e5" />
        <rect x="64" y="102" width="32" height="46" rx="6" fill="#3730a3" />
        <circle cx="145" cy="115" r="14" fill="#0f766e" />
        <rect x="129" y="132" width="32" height="36" rx="6" fill="#0f766e" />
        <circle cx="255" cy="115" r="14" fill="#6366f1" />
        <rect x="239" y="132" width="32" height="36" rx="6" fill="#4338ca" />
        <circle cx="320" cy="85" r="14" fill="#475569" />
        <rect x="304" y="102" width="32" height="46" rx="6" fill="#1e293b" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 400 180" className="h-44 w-full rounded-xl border border-[#E8EAF2] bg-[#F7F8FC]">
      <rect x="40" y="115" width="320" height="16" rx="4" fill="#94a3b8" opacity="0.5" />
      <rect x="145" y="65" width="90" height="50" rx="4" fill="#1e293b" />
      <rect x="151" y="71" width="78" height="38" fill="#dbeafe" />
      <circle cx="105" cy="60" r="16" fill="#4f46e5" />
      <path d="M88 58 Q105 36 122 58" fill="none" stroke="#0f172a" strokeWidth="4" />
      <rect x="85" y="80" width="40" height="35" rx="8" fill="#3730a3" />
      <rect x="260" y="92" width="20" height="23" rx="3" fill="#f59e0b" />
      <rect x="292" y="88" width="26" height="26" fill="#fef08a" stroke="#eab308" />
    </svg>
  );
};

export const CommunicationPage: React.FC = () => {
  const { contentOverview, activeProfile, refreshContent } = useAuth();
  const [tab, setTab] = useState<CommTab>("think");

  const [selectedLevelIdx, setSelectedLevelIdx] = useState(0);
  const [selectedExIdx, setSelectedExIdx] = useState(0);
  const [revealThinkSample, setRevealThinkSample] = useState(false);
  const [showSmallHint, setShowSmallHint] = useState(false);

  const [topicFilter, setTopicFilter] = useState<string>("all");
  const [topicCategory, setTopicCategory] = useState<string>("all");
  const [activeTopic, setActiveTopic] = useState<any | null>(null);

  const [selectedFwTopicIdx, setSelectedFwTopicIdx] = useState(0);
  const [selectedFluencyIdx, setSelectedFluencyIdx] = useState(0);
  const [selectedFluencyItemIdx, setSelectedFluencyItemIdx] = useState(0);
  const [history, setHistory] = useState<any[]>([]);

  const loadHistory = async () => {
    try {
      const rows = await apiFetch<any[]>("/api/speaking/history?limit=25");
      setHistory(rows);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (activeProfile) loadHistory();
  }, [activeProfile]);

  useEffect(() => {
    if (contentOverview?.own_topics?.length && !activeTopic) {
      setActiveTopic(contentOverview.own_topics[0]);
    }
  }, [contentOverview, activeTopic]);

  if (!contentOverview) {
    return <div className="h-64 animate-pulse rounded-2xl bg-[#F0EEFF]" />;
  }

  const levels = contentOverview.think_in_english || [];
  const currentLevel = levels[selectedLevelIdx] || levels[0];
  const currentThinkEx = currentLevel?.exercises?.[selectedExIdx] || currentLevel?.exercises?.[0];

  const allOwnTopics = contentOverview.own_topics || [];
  const topicCategories: string[] = Array.from(
    new Set(allOwnTopics.map((t: any) => t.category).filter(Boolean))
  );
  const ownTopics = allOwnTopics.filter(
    (t: any) =>
      (topicFilter === "all" || t.level === topicFilter) &&
      (topicCategory === "all" || t.category === topicCategory)
  );

  const framework = contentOverview.speaking_framework;
  const fluencyModes = contentOverview.fluency_modes || [];
  const currentFluency = fluencyModes[selectedFluencyIdx] || fluencyModes[0];

  const markLessonComplete = async (moduleSlug: string, lessonSlug: string, score?: number) => {
    await apiFetch("/api/progress", {
      method: "POST",
      body: JSON.stringify({
        module_slug: moduleSlug,
        lesson_slug: lessonSlug,
        status: "completed",
        score: score ?? 100,
        time_spent_sec: 120,
      }),
    });
    await refreshContent();
    await loadHistory();
  };

  const pickRandomTopic = () => {
    if (!ownTopics.length) return;
    const idx = Math.floor(Math.random() * ownTopics.length);
    setActiveTopic(ownTopics[idx]);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Speaking Studio & Think in English"
        subtitle="Train direct English thinking, speak spontaneously for 30s to 3m or open-ended, and master the 5-step speaking framework."
        badge="Communication Core"
      />

      <div className="flex flex-wrap gap-2 border-b border-[#E8EAF2] pb-3">
        {(
          [
            ["think", "Think in English (Levels 1–4)", <Brain className="h-4 w-4" />],
            ["own_topic", "Own Topic Studio (30s–3m)", <Mic className="h-4 w-4" />],
            ["framework", "How to Speak on Any Topic", <Compass className="h-4 w-4" />],
            ["fluency", "Fluency & Confidence Builder", <Sparkles className="h-4 w-4" />],
            ["history", `Speaking History (${history.length})`, <History className="h-4 w-4" />],
          ] as const
        ).map(([key, label, icon]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              tab === key
                ? "bg-brand-600 text-white shadow-sm"
                : "bg-white text-slate-700 ring-1 ring-[#E8EAF2] hover:bg-[#F7F8FC]"
            }`}
          >
            {icon}
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* TAB A: THINK IN ENGLISH */}
      {tab === "think" && currentLevel && currentThinkEx && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-4">
            {levels.map((lvl: any, idx: number) => {
              const progressKey = `think-in-english:${lvl.slug}`;
              const isDone = contentOverview.progress?.[progressKey]?.status === "completed";
              return (
                <button
                  key={lvl.slug}
                  type="button"
                  onClick={() => {
                    setSelectedLevelIdx(idx);
                    setSelectedExIdx(0);
                    setRevealThinkSample(false);
                    setShowSmallHint(false);
                  }}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    selectedLevelIdx === idx
                      ? "border-brand-600 bg-brand-50/70 ring-1 ring-brand-600"
                      : "border-[#E8EAF2] bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wide text-brand-700">
                      Level {lvl.level}
                    </span>
                    {isDone && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                  </div>
                  <p className="mt-1 text-sm font-bold text-[#172033]">{lvl.title}</p>
                  <p className="mt-1 text-xs text-[#64748B]">{lvl.subtitle}</p>
                </button>
              );
            })}
          </div>

          <div className="space-y-4 lg:col-span-8">
            <Card className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <h2 className="text-base font-bold text-[#172033]">{currentLevel.title}</h2>
                  <p className="text-xs text-[#64748B]">
                    Select an exercise below and respond directly in English
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {currentLevel.exercises.map((ex: any, i: number) => (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => {
                        setSelectedExIdx(i);
                        setRevealThinkSample(false);
                        setShowSmallHint(false);
                      }}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                        selectedExIdx === i
                          ? "bg-brand-600 text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-[#F0EEFF]"
                      }`}
                    >
                      Ex {i + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 space-y-4">
                <TanglishBox title="Level Strategy (Tanglish)" text={currentLevel.tanglish_guide} />

                <div className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                    Situation — {currentThinkEx.title}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#172033]">
                    {currentThinkEx.situation}
                  </p>

                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() => setShowSmallHint((v) => !v)}
                      className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100"
                    >
                      {showSmallHint ? "Hide Small Hint" : "Stuck? Show Small Hint"}
                    </button>
                  </div>

                  {showSmallHint && (
                    <>
                      <p className="mt-2.5 text-xs text-amber-900">
                        <span className="font-semibold">Small Hint: </span>
                        {currentThinkEx.tanglish_explanation}
                      </p>
                      <div className="mt-2.5">
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                          Starter Phrases
                        </p>
                        <div className="mt-1 flex flex-wrap gap-1.5">
                          {currentThinkEx.useful_phrases.map((ph: string) => (
                            <span
                              key={ph}
                              className="rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-brand-800 ring-1 ring-brand-200"
                            >
                              {ph}
                            </span>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <SpeakingRecorder
                  mode="think_english"
                  topicId={currentThinkEx.id}
                  topicTitle={`${currentLevel.title}: ${currentThinkEx.title}`}
                  prompt={currentThinkEx.situation}
                  defaultTargetSec={currentLevel.level === 4 ? 60 : 45}
                  allowDurationSelect={currentLevel.level === 4}
                  enablePrepTimer={currentLevel.level === 4}
                  expectedKeywords={currentThinkEx.keywords}
                  onEvaluated={(ev) => {
                    setRevealThinkSample(true);
                    markLessonComplete("think-in-english", currentLevel.slug, ev.scores.overall);
                  }}
                />

                {revealThinkSample && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                        Natural Reference Example (Compare & Retry)
                      </p>
                      <SpeakAloudButton text={currentThinkEx.sample_natural} />
                    </div>
                    <p className="mt-1.5 text-sm text-slate-800">
                      {currentThinkEx.sample_natural}
                    </p>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* TAB B: OWN TOPIC SPEAKING */}
      {tab === "own_topic" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="p-4 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <h2 className="text-sm font-bold text-[#172033]">
                Topic Library ({ownTopics.length})
              </h2>
              <button
                type="button"
                onClick={pickRandomTopic}
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
              >
                <Shuffle className="h-3.5 w-3.5" />
                Random Topic
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {["all", "beginner", "intermediate", "advanced"].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setTopicFilter(lvl)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium capitalize ${
                    topicFilter === lvl
                      ? "bg-brand-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-[#F0EEFF]"
                  }`}
                >
                  {lvl}
                </button>
              ))}
              <select
                value={topicCategory}
                onChange={(e) => setTopicCategory(e.target.value)}
                className="ml-auto rounded-lg border border-[#E8EAF2] bg-white px-2.5 py-1 text-xs text-slate-700"
              >
                <option value="all">All Categories</option>
                {topicCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-3 max-h-[460px] space-y-1.5 overflow-y-auto pr-1">
              {ownTopics.map((t: any) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTopic(t)}
                  className={`w-full rounded-xl border px-3 py-2.5 text-left transition ${
                    activeTopic?.id === t.id
                      ? "border-brand-600 bg-brand-50/70"
                      : "border-[#E8EAF2] bg-white hover:bg-[#F7F8FC]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#172033]">{t.title}</span>
                    <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium capitalize text-[#64748B]">
                      {t.level}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </Card>

          <div className="space-y-4 lg:col-span-7">
            {activeTopic && (
              <Card className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold capitalize text-brand-700">
                      {activeTopic.level}
                    </span>
                    {activeTopic.category && (
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-[#64748B]">
                        {activeTopic.category}
                      </span>
                    )}
                  </div>
                  <SpeakAloudButton text={activeTopic.title} label="Hear Prompt" />
                </div>
                <h2 className="mt-2 text-lg font-bold text-[#172033]">{activeTopic.title}</h2>

                <div className="mt-3">
                  <TanglishBox title="How to Build Your Own Answer" text={activeTopic.tanglish_cue} />
                </div>

                <div className="mt-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                    Idea Starters
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {activeTopic.starters.map((s: string) => (
                      <span
                        key={s}
                        className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <SpeakingRecorder
                    mode="own_topic"
                    topicId={activeTopic.id}
                    topicTitle={activeTopic.title}
                    prompt={activeTopic.title}
                    defaultTargetSec={60}
                    allowDurationSelect={true}
                    enablePrepTimer={true}
                    frameworkMode={true}
                    expectedKeywords={activeTopic.keywords}
                    onEvaluated={(ev) => {
                      markLessonComplete("own-topic-speaking", activeTopic.id, ev.scores.overall);
                    }}
                  />
                </div>
              </Card>
            )}
          </div>
        </div>
      )}

      {/* TAB C: HOW TO SPEAK ON ANY TOPIC */}
      {tab === "framework" && framework && (
        <div className="space-y-6">
          <Card className="p-5">
            <h2 className="text-base font-bold text-[#172033]">{framework.name}</h2>
            <div className="mt-3">
              <TanglishBox text={framework.tanglish_overview} />
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {framework.steps.map((st: any) => (
                <div
                  key={st.step}
                  className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-3.5"
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                    {st.step}
                  </span>
                  <h3 className="mt-2 text-sm font-bold text-[#172033]">{st.name}</h3>
                  <p className="mt-1 text-xs text-[#64748B]">{st.purpose}</p>
                  <p className="mt-2 text-[11px] font-medium text-amber-900">{st.tanglish}</p>
                  <div className="mt-2 rounded-lg bg-white p-2 text-[11px] italic text-slate-700 ring-1 ring-[#E8EAF2]">
                    "{st.example}"
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-bold text-[#172033]">
                What To Do If You Forget a Word or Lose Confidence Mid-Sentence
              </h3>
              <div className="mt-2.5 grid gap-3 md:grid-cols-3">
                {framework.recovery_strategies.map((r: any, i: number) => (
                  <div
                    key={i}
                    className="rounded-xl border border-indigo-200/80 bg-indigo-50/50 p-3.5 text-xs"
                  >
                    <p className="font-bold text-indigo-950">{r.situation}</p>
                    <p className="mt-1 text-indigo-900">{r.tanglish}</p>
                    <p className="mt-2 rounded-lg bg-white px-2.5 py-1.5 font-semibold text-brand-800 ring-1 ring-indigo-100">
                      Say: "{r.phrase}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#172033]">Guided Framework Practice Topics</h3>
              <div className="flex flex-wrap gap-1.5">
                {framework.practice_topics.map((pt: any, idx: number) => (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => setSelectedFwTopicIdx(idx)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                      selectedFwTopicIdx === idx
                        ? "bg-brand-600 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-[#F0EEFF]"
                    }`}
                  >
                    {pt.topic}
                  </button>
                ))}
              </div>
            </div>

            {framework.practice_topics[selectedFwTopicIdx] && (
              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-brand-200 bg-brand-50/50 p-3 text-sm">
                  <span className="font-semibold text-brand-900">Suggested Opening Line: </span>
                  <span className="text-slate-800">
                    "{framework.practice_topics[selectedFwTopicIdx].starter}"
                  </span>
                </div>
                <SpeakingRecorder
                  mode="framework"
                  topicId={framework.practice_topics[selectedFwTopicIdx].id}
                  topicTitle={framework.practice_topics[selectedFwTopicIdx].topic}
                  prompt={`Speak using all 5 IMREC steps on: ${framework.practice_topics[selectedFwTopicIdx].topic}`}
                  defaultTargetSec={60}
                  allowDurationSelect={true}
                  frameworkMode={true}
                  onEvaluated={(ev) =>
                    markLessonComplete("own-topic-speaking", "imrec-speaking-framework", ev.scores.overall)
                  }
                />
              </div>
            )}
          </Card>
        </div>
      )}

      {/* TAB D: FLUENCY & CONFIDENCE BUILDER */}
      {tab === "fluency" && currentFluency && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            {fluencyModes.map((fm: any, idx: number) => (
              <button
                key={fm.id}
                type="button"
                onClick={() => {
                  setSelectedFluencyIdx(idx);
                  setSelectedFluencyItemIdx(0);
                }}
                className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-left transition ${
                  selectedFluencyIdx === idx
                    ? "border-brand-600 bg-brand-50/70"
                    : "border-[#E8EAF2] bg-white hover:bg-[#F7F8FC]"
                }`}
              >
                <Layers className="h-4 w-4 shrink-0 text-brand-600" />
                <div>
                  <p className="text-sm font-bold text-[#172033]">{fm.title}</p>
                  <p className="text-xs text-[#64748B]">Target: {fm.target_sec}s</p>
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8">
            <Card className="space-y-4 p-5">
              <h2 className="text-base font-bold text-[#172033]">{currentFluency.title}</h2>
              <TanglishBox text={currentFluency.tanglish} />

              {currentFluency.category === "picture" && currentFluency.scenes && (
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {currentFluency.scenes.map((sc: any, i: number) => (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => setSelectedFluencyItemIdx(i)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                          selectedFluencyItemIdx === i
                            ? "bg-brand-600 text-white"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {sc.title}
                      </button>
                    ))}
                  </div>
                  {currentFluency.scenes[selectedFluencyItemIdx] && (
                    <div className="space-y-3">
                      <PictureSceneGraphic sceneId={currentFluency.scenes[selectedFluencyItemIdx].id} />
                      <p className="text-xs text-slate-700">
                        <span className="font-semibold">Observe: </span>
                        {currentFluency.scenes[selectedFluencyItemIdx].elements.join(" • ")}
                      </p>
                      <SpeakingRecorder
                        mode="fluency"
                        topicId={currentFluency.scenes[selectedFluencyItemIdx].id}
                        topicTitle={`Picture: ${currentFluency.scenes[selectedFluencyItemIdx].title}`}
                        prompt={currentFluency.scenes[selectedFluencyItemIdx].guide}
                        defaultTargetSec={60}
                        onEvaluated={() => loadHistory()}
                      />
                    </div>
                  )}
                </div>
              )}

              {currentFluency.category === "shadowing" && currentFluency.passages && (
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {currentFluency.passages.map((p: any, i: number) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedFluencyItemIdx(i)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                          selectedFluencyItemIdx === i
                            ? "bg-brand-600 text-white"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {p.title}
                      </button>
                    ))}
                  </div>
                  {currentFluency.passages[selectedFluencyItemIdx] && (
                    <div className="space-y-3">
                      <div className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#64748B]">
                            Read Aloud / Shadow Passage
                          </span>
                          <SpeakAloudButton
                            text={currentFluency.passages[selectedFluencyItemIdx].text}
                            rate={0.92}
                            label="Play Model Voice"
                          />
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[#172033]">
                          {currentFluency.passages[selectedFluencyItemIdx].text}
                        </p>
                      </div>
                      <SpeakingRecorder
                        mode="fluency"
                        topicId={currentFluency.passages[selectedFluencyItemIdx].id}
                        topicTitle={`Shadowing: ${currentFluency.passages[selectedFluencyItemIdx].title}`}
                        prompt={currentFluency.passages[selectedFluencyItemIdx].text}
                        defaultTargetSec={45}
                        onEvaluated={() => loadHistory()}
                      />
                    </div>
                  )}
                </div>
              )}

              {currentFluency.prompts && (
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {currentFluency.prompts.map((_: string, i: number) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSelectedFluencyItemIdx(i)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                          selectedFluencyItemIdx === i
                            ? "bg-brand-600 text-white"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        Prompt {i + 1}
                      </button>
                    ))}
                  </div>
                  <div className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-4">
                    <p className="text-sm font-semibold text-[#172033]">
                      {currentFluency.prompts[selectedFluencyItemIdx] || currentFluency.prompts[0]}
                    </p>
                  </div>
                  <SpeakingRecorder
                    mode="fluency"
                    topicId={currentFluency.id}
                    topicTitle={currentFluency.title}
                    prompt={currentFluency.prompts[selectedFluencyItemIdx] || currentFluency.prompts[0]}
                    defaultTargetSec={currentFluency.target_sec}
                    allowDurationSelect={true}
                    enablePrepTimer={true}
                    onEvaluated={() => loadHistory()}
                  />
                </div>
              )}
            </Card>
          </div>
        </div>
      )}

      {/* TAB E: HISTORY */}
      {tab === "history" && (
        <Card className="p-5">
          <h2 className="text-base font-bold text-[#172033]">
            Speaking Recordings & History ({activeProfile?.name})
          </h2>
          <p className="mt-1 text-xs text-[#64748B]">
            Isolated to your active learner profile.
          </p>

          <div className="mt-4 space-y-3">
            {history.length === 0 ? (
              <EmptyState
                title="No speaking sessions yet"
                description="Complete a Think in English or Own Topic speaking session to see your history and improvements here."
              />
            ) : (
              history.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="rounded-md bg-brand-50 px-2 py-0.5 text-[10px] font-semibold uppercase text-brand-700">
                        {item.mode.replace("_", " ")}
                      </span>
                      <h3 className="mt-1 text-sm font-bold text-[#172033]">{item.topic_title}</h3>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-semibold text-slate-700">
                      <span>{item.duration_sec}s</span>
                      {item.wpm > 0 && <span>{item.wpm} WPM</span>}
                      <span>Fillers: {item.filler_words_count}</span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-brand-700 ring-1 ring-[#E8EAF2]">
                        Score: {item.overall_score}
                      </span>
                    </div>
                  </div>
                  {(item.transcript || item.written_response) && (
                    <p className="mt-2 text-xs leading-relaxed text-slate-700">
                      "{item.transcript || item.written_response}"
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </Card>
      )}
    </div>
  );
};
