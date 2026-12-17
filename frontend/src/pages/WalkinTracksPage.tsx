import React, { useEffect, useState } from "react";
import { Briefcase, CheckCircle2, MessageSquare, Shield, XCircle } from "lucide-react";
import {
  Card,
  SectionHeader,
  SpeakAloudButton,
  TanglishBox,
} from "../components/CommonUI";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../lib/api";

export const WalkinTracksPage: React.FC = () => {
  const { contentOverview, activeProfile, refreshContent } = useAuth();
  const [selectedSlug, setSelectedSlug] = useState("ar-caller");
  const [questions, setQuestions] = useState<any[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [quizResult, setQuizResult] = useState<any | null>(null);

  const tracks = contentOverview?.walkin_tracks || [];
  const activeTrack = tracks.find((t: any) => t.slug === selectedSlug) || tracks[0];

  useEffect(() => {
    if (!activeTrack || !activeProfile) return;
    setAnswers({});
    setQuizResult(null);
    apiFetch<any[]>(`/api/questions?category=walkin_role&topic=${activeTrack.slug}&limit=10`)
      .then(setQuestions)
      .catch(() => setQuestions([]));
  }, [activeTrack?.slug, activeProfile]);

  const submitRoleAssessment = async () => {
    if (!questions.length) return;
    const payload = questions
      .filter((q) => answers[q.id])
      .map((q) => ({ question_id: q.id, selected_answer: answers[q.id] }));
    if (payload.length < questions.length) return;
    const res = await apiFetch("/api/quizzes/submit", {
      method: "POST",
      body: JSON.stringify({
        category: "walkin_role",
        topic: activeTrack.slug,
        difficulty: "medium",
        time_taken_sec: 60,
        answers: payload,
      }),
    });
    setQuizResult(res);
    await apiFetch("/api/progress", {
      method: "POST",
      body: JSON.stringify({
        module_slug: "walkin-tracks",
        lesson_slug: `track-${activeTrack.slug}`,
        status: "completed",
        score: res.accuracy_pct,
        time_spent_sec: 180,
      }),
    });
    await refreshContent();
  };

  if (!contentOverview) {
    return <div className="h-64 animate-pulse rounded-2xl bg-[#F0EEFF]" />;
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Walk-in Interview Preparation Tracks"
        subtitle="Role-specific playbooks for 9 Non-IT & Healthcare roles — vocabulary, responsibilities, live scenarios, sample calls, and assessments."
        badge="9 Role Tracks"
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="p-3 lg:col-span-4">
          <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-[#64748B]">
            Select Target Role
          </p>
          <div className="space-y-1">
            {tracks.map((tr: any) => {
              const pKey = `walkin-tracks:track-${tr.slug}`;
              const isDone = contentOverview.progress?.[pKey]?.status === "completed";
              return (
                <button
                  key={tr.slug}
                  type="button"
                  onClick={() => setSelectedSlug(tr.slug)}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-xs transition ${
                    selectedSlug === tr.slug
                      ? "bg-brand-600 font-semibold text-white shadow-sm"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <div>
                    <p className="font-semibold">{tr.title}</p>
                    <p className={`text-[10px] ${selectedSlug === tr.slug ? "text-brand-100" : "text-slate-400"}`}>
                      {tr.category}
                    </p>
                  </div>
                  {isDone && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />}
                </button>
              );
            })}
          </div>
        </Card>

        {activeTrack && (
          <div className="space-y-5 lg:col-span-8">
            <Card className="space-y-4 p-5">
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700">
                    {activeTrack.category}
                  </span>
                  <h2 className="mt-1 text-lg font-bold text-[#172033]">{activeTrack.title}</h2>
                </div>
                <Briefcase className="h-5 w-5 text-brand-600" />
              </div>

              <p className="text-sm leading-relaxed text-slate-700">{activeTrack.overview}</p>
              <TanglishBox title="Role Overview in Tanglish" text={activeTrack.tanglish_overview} />

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-slate-700">
                    Core Responsibilities
                  </h3>
                  <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs text-slate-700">
                    {activeTrack.responsibilities.map((r: string, i: number) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-slate-700">
                    Communication Expectations
                  </h3>
                  <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs text-slate-700">
                    {activeTrack.communication_expectations.map((c: string, i: number) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#172033]">Essential Role Vocabulary</h3>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                  {activeTrack.vocabulary.map((v: any) => (
                    <div
                      key={v.term}
                      className="rounded-xl border border-[#E8EAF2] bg-white p-3 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-navy-900">{v.term}</span>
                        <SpeakAloudButton text={v.term} label="Hear" />
                      </div>
                      <p className="mt-1 text-[#64748B]">{v.meaning}</p>
                      <p className="mt-1 font-medium text-amber-800">Tanglish: {v.tanglish}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#172033]">Role-Specific Scenarios</h3>
                <div className="mt-2.5 space-y-2.5">
                  {activeTrack.scenarios.map((sc: any, i: number) => (
                    <div
                      key={i}
                      className="rounded-xl border border-indigo-200/80 bg-indigo-50/40 p-4 text-xs"
                    >
                      <p className="font-bold text-indigo-950">
                        <Shield className="mr-1 inline h-3.5 w-3.5" />
                        {sc.title}
                      </p>
                      <p className="mt-1 text-slate-700">
                        <span className="font-semibold">Situation: </span>
                        {sc.situation}
                      </p>
                      <p className="mt-1.5 text-emerald-900">
                        <span className="font-semibold">How to Handle: </span>
                        {sc.expected_response}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {activeTrack.sample_conversation?.length > 0 && (
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#172033]">
                      <MessageSquare className="mr-1.5 inline h-4 w-4 text-brand-600" />
                      Sample Workplace Conversation
                    </h3>
                    <SpeakAloudButton
                      text={activeTrack.sample_conversation.map((l: any) => l.text).join(" ")}
                      label="Play Conversation"
                    />
                  </div>
                  <div className="mt-2 space-y-2 rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-4 text-xs">
                    {activeTrack.sample_conversation.map((line: any, i: number) => (
                      <div key={i}>
                        <span className="font-bold text-navy-900">{line.speaker}: </span>
                        <span className="text-slate-700">{line.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#E8EAF2] p-4 text-xs">
                  <h4 className="font-bold text-[#172033]">Common Role Questions</h4>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-700">
                    {activeTrack.common_questions.map((q: string, i: number) => (
                      <li key={i}>{q}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-[#E8EAF2] p-4 text-xs">
                  <h4 className="font-bold text-[#172033]">Likely HR Questions</h4>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-700">
                    {activeTrack.hr_questions.map((q: string, i: number) => (
                      <li key={i}>{q}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>

            {questions.length > 0 && (
              <Card className="space-y-4 p-5">
                <h3 className="text-base font-bold text-[#172033]">
                  Track Final Assessment ({questions.length} Questions)
                </h3>
                {quizResult && (
                  <div className="rounded-xl border border-brand-200 bg-brand-50 p-3 text-sm font-bold text-brand-900">
                    Score: {quizResult.score}/{quizResult.total_questions} ({quizResult.accuracy_pct}%)
                  </div>
                )}
                {questions.map((q, idx) => {
                  const rev = quizResult?.review?.find((r: any) => r.question_id === q.id);
                  return (
                    <div key={q.id} className="rounded-xl border border-[#E8EAF2] p-4">
                      <p className="text-sm font-semibold text-[#172033]">
                        {idx + 1}. {q.prompt}
                      </p>
                      <div className="mt-2 grid gap-2 sm:grid-cols-2">
                        {q.options.map((opt: string) => {
                          const selected = answers[q.id] === opt;
                          const isCorrect = rev && opt === rev.correct_answer;
                          const isWrong = rev && selected && !rev.is_correct;
                          return (
                            <button
                              key={opt}
                              type="button"
                              disabled={Boolean(quizResult)}
                              onClick={() => setAnswers((p) => ({ ...p, [q.id]: opt }))}
                              className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs ${
                                isCorrect
                                  ? "border-emerald-500 bg-emerald-50 font-semibold"
                                  : isWrong
                                  ? "border-rose-400 bg-rose-50"
                                  : selected
                                  ? "border-brand-600 bg-brand-50 font-semibold"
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
                      {rev && <p className="mt-2 text-xs text-[#64748B]">{rev.explanation}</p>}
                    </div>
                  );
                })}
                {!quizResult && (
                  <button
                    type="button"
                    disabled={Object.keys(answers).length < questions.length}
                    onClick={submitRoleAssessment}
                    className="rounded-xl bg-brand-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-brand-700 disabled:opacity-40"
                  >
                    Submit Track Assessment
                  </button>
                )}
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
