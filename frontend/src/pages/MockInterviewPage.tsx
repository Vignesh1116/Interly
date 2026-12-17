import React, { useEffect, useState } from "react";
import { Award, Play, RotateCcw, ShieldCheck, Video } from "lucide-react";
import {
  Card,
  EmptyState,
  ErrorBanner,
  ProgressBar,
  SectionHeader,
  SpeakAloudButton,
  TanglishBox,
} from "../components/CommonUI";
import { SpeakingRecorder } from "../components/SpeakingRecorder";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../lib/api";

export const MockInterviewPage: React.FC = () => {
  const { activeProfile } = useAuth();
  const [tracks, setTracks] = useState<any[]>([]);
  const [sessions, setSessions] = useState<any[]>([]);
  const [selectedTrack, setSelectedTrack] = useState("hr");
  const [activeSession, setActiveSession] = useState<any | null>(null);
  const [lastFeedback, setLastFeedback] = useState<any | null>(null);
  const [finalSummary, setFinalSummary] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);

  const loadMetadata = async () => {
    try {
      const [tr, sess] = await Promise.all([
        apiFetch<any[]>("/api/mock-interviews/tracks"),
        apiFetch<any[]>("/api/mock-interviews/sessions"),
      ]);
      setTracks(tr);
      setSessions(sess);
    } catch (err: any) {
      setError(err.message);
    }
  };

  useEffect(() => {
    if (activeProfile) loadMetadata();
  }, [activeProfile]);

  const startSession = async (trackKey: string) => {
    setStarting(true);
    setError(null);
    setLastFeedback(null);
    setFinalSummary(null);
    try {
      const res = await apiFetch("/api/mock-interviews/start", {
        method: "POST",
        body: JSON.stringify({ track: trackKey }),
      });
      setActiveSession(res);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setStarting(false);
    }
  };

  const handleAnswerSubmit = async (payload: {
    text: string;
    durationSec: number;
  }) => {
    if (!activeSession) return;
    const res = await apiFetch<any>(`/api/mock-interviews/${activeSession.session_id}/answer`, {
      method: "POST",
      body: JSON.stringify({
        user_answer: payload.text,
        duration_sec: payload.durationSec,
      }),
    });
    setLastFeedback(res.answer_feedback);
    if (res.status === "completed") {
      setFinalSummary(res.final_summary);
      setActiveSession(null);
      await loadMetadata();
    } else {
      setActiveSession({
        ...activeSession,
        current_step: res.current_step,
        total_planned: res.total_planned,
        current_question: res.next_question,
      });
    }
  };

  const activeTrackMeta = tracks.find((t) => t.track === selectedTrack);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Mock Interview Simulator"
        subtitle="A calm, realistic interview room — one question at a time, dynamic follow-ups based on your answer, and a comprehensive scorecard."
        badge="8 Tracks"
      />

      {error && <ErrorBanner message={error} />}

      {!activeSession && !finalSummary && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-8">
            {tracks.map((tr) => (
              <Card
                key={tr.track}
                interactive
                className={`p-4 ${
                  selectedTrack === tr.track ? "border-brand-600 ring-1 ring-brand-600" : ""
                }`}
              >
                <div onClick={() => setSelectedTrack(tr.track)} className="cursor-pointer">
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-brand-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-brand-700">
                      {tr.track.replace("_", " ")}
                    </span>
                    <span className="text-[11px] text-[#64748B]">
                      {tr.question_count}+ questions
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold text-[#172033]">{tr.title}</h3>
                  <p className="mt-0.5 text-xs text-[#64748B]">{tr.role}</p>
                </div>
                <button
                  type="button"
                  disabled={starting}
                  onClick={() => startSession(tr.track)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-brand-700 active:scale-[0.98]"
                >
                  <Play className="h-3.5 w-3.5" />
                  Enter Interview Room
                </button>
              </Card>
            ))}
          </div>

          <Card className="p-5 lg:col-span-4">
            <h3 className="text-sm font-bold text-[#172033]">Recent Mock Sessions</h3>
            <div className="mt-3 space-y-2.5">
              {sessions.length === 0 ? (
                <EmptyState
                  title="No completed mocks yet"
                  description="Choose any interview track on the left to begin your realistic mock interview."
                />
              ) : (
                sessions.map((s) => (
                  <div
                    key={s.id}
                    className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-3 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#172033]">{s.role}</span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 font-semibold text-brand-700 ring-1 ring-[#E8EAF2]">
                        {s.status === "completed" ? `${s.score}/100` : "In Progress"}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#64748B]">
                      {new Date(s.created_at).toLocaleDateString()} • {s.evaluation_source}
                    </p>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      )}

      {/* LIVE INTERVIEW ROOM */}
      {activeSession && (
        <Card className="space-y-4 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-brand-700">
                <Video className="h-3.5 w-3.5" />
                Live Interview Room • {activeSession.role}
              </span>
              <p className="mt-0.5 text-xs text-[#64748B]">
                Question {activeSession.current_step + 1} of ~{activeSession.total_planned}
                {activeSession.current_question?.is_followup ? " (Dynamic Follow-up)" : ""}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveSession(null)}
              className="rounded-xl border border-[#E8EAF2] px-3 py-1.5 text-xs font-medium text-[#64748B] hover:bg-[#F7F8FC]"
            >
              Exit Room
            </button>
          </div>

          <ProgressBar value={activeSession.current_step + 1} max={activeSession.total_planned} />

          {activeTrackMeta && <TanglishBox text={activeTrackMeta.tanglish_note} />}

          {/* Interviewer Presence Card */}
          <div className="rounded-2xl bg-gradient-to-br from-navy-900 via-navy-800 to-indigo-950 p-5 text-white shadow-elevated">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500/30 ring-1 ring-brand-400/50">
                  <ShieldCheck className="h-4 w-4 text-brand-200" />
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-200">
                  Panel Interviewer
                </span>
              </div>
              <SpeakAloudButton text={activeSession.current_question?.text || ""} label="Hear Interviewer" />
            </div>
            <p className="mt-3 font-display text-base font-semibold leading-relaxed sm:text-lg">
              {activeSession.current_question?.text}
            </p>
          </div>

          <SpeakingRecorder
            mode="mock_interview"
            topicId={activeSession.current_question?.id}
            topicTitle={activeSession.role}
            prompt={activeSession.current_question?.text || ""}
            defaultTargetSec={60}
            submitLabel="Submit Answer & Continue"
            customSubmitHandler={async ({ text, durationSec }) => {
              await handleAnswerSubmit({ text, durationSec });
            }}
          />

          {lastFeedback && (
            <div className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-4 text-xs">
              <p className="font-bold text-[#172033]">
                Previous Answer Feedback — Score {lastFeedback.scores.overall}/100
              </p>
              {lastFeedback.improved_version && (
                <p className="mt-1.5 text-slate-700">
                  <span className="font-semibold text-brand-800">More Natural Version: </span>
                  {lastFeedback.improved_version}
                </p>
              )}
              {lastFeedback.suggestions?.length > 0 && (
                <p className="mt-1 text-[#64748B]">Tip: {lastFeedback.suggestions[0]}</p>
              )}
            </div>
          )}
        </Card>
      )}

      {/* COMPLETED SUMMARY */}
      {finalSummary && (
        <Card className="space-y-4 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#172033]">
                  Mock Interview Complete — Overall {finalSummary.average_score}/100
                </h2>
                <p className="text-xs text-[#64748B]">
                  Answered {finalSummary.total_questions_answered} questions • Source: {finalSummary.evaluation_source}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setFinalSummary(null)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Back to Tracks
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {[
              ["Relevance", finalSummary.avg_relevance],
              ["Grammar", finalSummary.avg_grammar],
              ["Clarity", finalSummary.avg_clarity],
              ["Structure", finalSummary.avg_structure],
              ["Vocabulary", finalSummary.avg_vocabulary],
            ].map(([label, val]) => (
              <div
                key={String(label)}
                className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-3"
              >
                <p className="text-xs text-[#64748B]">{label}</p>
                <p className="mt-1 mb-1.5 text-xl font-bold text-[#172033]">{val}</p>
                <ProgressBar value={Number(val)} />
              </div>
            ))}
          </div>

          {lastFeedback?.improved_version && (
            <div className="rounded-xl border border-brand-200 bg-brand-50/50 p-4 text-xs">
              <p className="font-bold text-brand-900">Final Answer Upgrade</p>
              <p className="mt-1 text-slate-800">{lastFeedback.improved_version}</p>
            </div>
          )}

          {finalSummary.suggested_retry_questions?.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-amber-900">
                Suggested Retry Questions (Scored Below 75)
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-amber-950">
                {finalSummary.suggested_retry_questions.map((rq: string, i: number) => (
                  <li key={i}>{rq}</li>
                ))}
              </ul>
            </div>
          )}
        </Card>
      )}
    </div>
  );
};
