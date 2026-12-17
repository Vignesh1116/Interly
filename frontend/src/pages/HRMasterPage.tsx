import React, { useState } from "react";
import { CheckCircle2, Eye, EyeOff, UserCheck } from "lucide-react";
import {
  Card,
  SectionHeader,
  SpeakAloudButton,
  TanglishBox,
} from "../components/CommonUI";
import { SpeakingRecorder } from "../components/SpeakingRecorder";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../lib/api";

export const HRMasterPage: React.FC = () => {
  const { contentOverview, refreshContent } = useAuth();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [selectedCat, setSelectedCat] = useState("all");
  const [showSample, setShowSample] = useState(false);

  if (!contentOverview) {
    return <div className="h-64 animate-pulse rounded-2xl bg-[#F0EEFF]" />;
  }

  const allQuestions = contentOverview.hr_questions || [];
  const categories: string[] = Array.from(
    new Set(allQuestions.map((q: any) => q.category || "A. HR Interview"))
  );
  const questions = allQuestions.filter(
    (q: any) => selectedCat === "all" || (q.category || "A. HR Interview") === selectedCat
  );
  const activeQ = questions[selectedIdx] || questions[0];

  const handleEvaluated = async (score: number) => {
    await apiFetch("/api/progress", {
      method: "POST",
      body: JSON.stringify({
        module_slug: "hr-master",
        lesson_slug: activeQ.id,
        status: "completed",
        score,
        time_spent_sec: 90,
      }),
    });
    await refreshContent();
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Real Interview Preparation"
        subtitle="Practice realistic HR, Communication, Unexpected, BPO/Non-IT, AR Caller/RCM, and Technical Support patterns — answer first, then refine without memorizing."
        badge={`${allQuestions.length} Interview Patterns`}
      />

      <div className="rounded-xl border border-[#E8EAF2] bg-white px-4 py-3 text-xs text-[#64748B] shadow-soft">
        Note: These questions reflect realistic patterns commonly used across Non-IT and Healthcare interviews. Individual companies vary their wording — focus on building clear, honest answers in your own voice.
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => {
            setSelectedCat("all");
            setSelectedIdx(0);
          }}
          className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
            selectedCat === "all"
              ? "bg-brand-600 text-white"
              : "bg-white text-slate-700 ring-1 ring-[#E8EAF2] hover:bg-[#F7F8FC]"
          }`}
        >
          All ({allQuestions.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setSelectedCat(cat);
              setSelectedIdx(0);
            }}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              selectedCat === cat
                ? "bg-brand-600 text-white"
                : "bg-white text-slate-700 ring-1 ring-[#E8EAF2] hover:bg-[#F7F8FC]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="p-3 lg:col-span-4">
          <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-[#64748B]">
            Interview Question Bank
          </p>
          <div className="max-h-[640px] space-y-1 overflow-y-auto pr-1">
            {questions.map((q: any, idx: number) => {
              const isDone = contentOverview.progress?.[`hr-master:${q.id}`]?.status === "completed";
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setSelectedIdx(idx);
                    setShowSample(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-xs transition ${
                    selectedIdx === idx
                      ? "bg-brand-600 font-semibold text-white shadow-sm"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <span className="truncate">
                    {idx + 1}. {q.question}
                  </span>
                  {isDone && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />}
                </button>
              );
            })}
          </div>
        </Card>

        {activeQ && (
          <div className="space-y-4 lg:col-span-8">
            <Card className="space-y-4 p-5">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-brand-700">
                    <UserCheck className="h-4 w-4" />
                    <span>{activeQ.category || "A. HR Interview"} • Question #{selectedIdx + 1}</span>
                  </div>
                  <h2 className="mt-1 text-lg font-bold text-[#172033]">{activeQ.question}</h2>
                </div>
                <SpeakAloudButton text={activeQ.question} label="Hear Interviewer" />
              </div>

              <div className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-4 text-xs">
                <p className="font-bold uppercase tracking-wide text-[#64748B]">
                  What Interviewers Look For
                </p>
                <p className="mt-1 text-sm text-slate-800">{activeQ.what_hr_expects}</p>
              </div>

              <TanglishBox title="Answer Structure (Tanglish)" text={activeQ.tanglish_structure} />

              <SpeakingRecorder
                mode="hr_practice"
                topicId={activeQ.id}
                topicTitle={activeQ.question}
                prompt={activeQ.question}
                defaultTargetSec={60}
                expectedKeywords={activeQ.keywords}
                onEvaluated={(ev) => handleEvaluated(ev.scores.overall)}
                submitLabel="Analyze Answer & Save"
              />

              <div>
                <button
                  type="button"
                  onClick={() => setShowSample((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8EAF2] bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#F7F8FC]"
                >
                  {showSample ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {showSample ? "Hide Reference Example" : "Compare With Reference Structure Example"}
                </button>
                {showSample && (
                  <div className="mt-2 rounded-xl border border-brand-200 bg-brand-50/50 p-4 text-sm text-slate-800">
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-xs font-bold text-brand-900">
                        Reference Example (Adapt — Do Not Memorize)
                      </span>
                      <SpeakAloudButton text={activeQ.simple_example} />
                    </div>
                    <p>{activeQ.simple_example}</p>
                  </div>
                )}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};
