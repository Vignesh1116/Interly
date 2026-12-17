import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, CheckCircle2, Circle, Clock, RotateCcw } from "lucide-react";
import { Card, ErrorBanner, ProgressBar, SectionHeader, SuccessBanner, TanglishBox } from "../components/CommonUI";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../lib/api";

export const SevenDayPage: React.FC = () => {
  const { activeProfile } = useAuth();
  const [days, setDays] = useState<any[]>([]);
  const [selectedDay, setSelectedDay] = useState(1);
  const [notesDraft, setNotesDraft] = useState("");
  const [scoreDraft, setScoreDraft] = useState("");
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadDays = async () => {
    try {
      const data = await apiFetch<any[]>("/api/seven-day");
      setDays(data);
      const cur = data.find((d) => d.day === selectedDay) || data[0];
      if (cur) {
        setNotesDraft(cur.revision_notes || "");
        setScoreDraft(cur.assessment_score !== null && cur.assessment_score !== undefined ? String(cur.assessment_score) : "");
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  useEffect(() => {
    if (activeProfile) loadDays();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeProfile]);

  const active = days.find((d) => d.day === selectedDay) || days[0];

  const handleSelectDay = (dayNum: number) => {
    setSelectedDay(dayNum);
    setSavedMsg(null);
    const found = days.find((d) => d.day === dayNum);
    if (found) {
      setNotesDraft(found.revision_notes || "");
      setScoreDraft(found.assessment_score !== null && found.assessment_score !== undefined ? String(found.assessment_score) : "");
    }
  };

  const toggleTask = async (taskId: string) => {
    if (!active) return;
    const current = active.completed_tasks || [];
    const next = current.includes(taskId)
      ? current.filter((x: string) => x !== taskId)
      : [...current, taskId];
    await apiFetch(`/api/seven-day/${active.day}`, {
      method: "PUT",
      body: JSON.stringify({ completed_tasks: next }),
    });
    await loadDays();
  };

  const saveNotesAndScore = async () => {
    if (!active) return;
    setSavedMsg(null);
    const payload: any = { revision_notes: notesDraft };
    if (scoreDraft.trim() !== "" && !Number.isNaN(Number(scoreDraft))) {
      payload.assessment_score = Math.min(100, Math.max(0, Number(scoreDraft)));
    }
    await apiFetch(`/api/seven-day/${active.day}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
    setSavedMsg("Revision notes & assessment score saved.");
    await loadDays();
  };

  const repeatDay = async () => {
    if (!active) return;
    await apiFetch(`/api/seven-day/${active.day}`, {
      method: "PUT",
      body: JSON.stringify({ increment_repeat: true }),
    });
    setSavedMsg(`Day ${active.day} reset for repeat practice!`);
    await loadDays();
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Walk-in Quick Preparation Schedule"
        subtitle="Optional 7-part walk-in revision checklist for upcoming interviews. Every module is unlocked — repeat any section at your own pace."
        badge="Self-Paced"
      />

      {error && <ErrorBanner message={error} />}
      {savedMsg && <SuccessBanner message={savedMsg} />}

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-4">
          {days.map((d) => {
            const doneCount = d.completed_tasks?.length || 0;
            const totalCount = d.tasks?.length || 1;
            const pct = Math.round((doneCount / totalCount) * 100);
            return (
              <button
                key={d.day}
                type="button"
                onClick={() => handleSelectDay(d.day)}
                className={`w-full rounded-xl border p-3.5 text-left transition ${
                  selectedDay === d.day
                    ? "border-brand-600 bg-brand-50/70 ring-1 ring-brand-600"
                    : "border-[#E8EAF2] bg-white hover:bg-[#F7F8FC]"
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-brand-700">
                    <CalendarDays className="mr-1 inline h-3.5 w-3.5" />
                    Stage {d.day}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                    {pct}% ({doneCount}/{totalCount})
                  </span>
                </div>
                <p className="mt-1 mb-2 text-sm font-bold text-[#172033]">{d.title}</p>
                <ProgressBar value={doneCount} max={totalCount} colorClass="bg-emerald-500" />
              </button>
            );
          })}
        </div>

        {active && (
          <Card className="space-y-5 p-5 lg:col-span-8">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#64748B]">
                  <Clock className="h-3.5 w-3.5" />
                  <span>Estimated ~{active.estimated_minutes} mins</span>
                  {active.repeat_count > 0 && (
                    <span className="rounded-full bg-indigo-50 px-2 py-0.5 font-semibold text-indigo-700">
                      Repeated {active.repeat_count}x
                    </span>
                  )}
                </div>
                <h2 className="mt-1 text-lg font-bold text-[#172033]">{active.title}</h2>
              </div>
              <button
                type="button"
                onClick={repeatDay}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8EAF2] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#F7F8FC]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Repeat Stage
              </button>
            </div>

            <p className="text-sm text-slate-700">{active.objective}</p>
            <TanglishBox title={`Stage ${active.day} Communication Focus`} text={active.tanglish_focus} />

            <div className="space-y-2">
              <h3 className="text-sm font-bold text-[#172033]">Practice Tasks</h3>
              {active.tasks.map((task: any) => {
                const isDone = (active.completed_tasks || []).includes(task.id);
                return (
                  <div
                    key={task.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] px-3.5 py-3"
                  >
                    <button
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      className="flex flex-1 items-center gap-2.5 text-left"
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      ) : (
                        <Circle className="h-4 w-4 shrink-0 text-slate-400" />
                      )}
                      <span
                        className={`text-sm ${
                          isDone
                            ? "text-slate-400 line-through"
                            : "font-medium text-[#172033]"
                        }`}
                      >
                        {task.label}
                      </span>
                    </button>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#64748B]">{task.est_min}m</span>
                      <Link
                        to={task.link}
                        className="inline-flex items-center gap-1 rounded-xl bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
                      >
                        Practice
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid gap-4 border-t border-slate-100 pt-4 sm:grid-cols-12">
              <div className="sm:col-span-8">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Revision Notes & Previous Mistakes to Fix
                </label>
                <textarea
                  rows={3}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  placeholder="Write grammar traps, filler words, or HR points you want to remember..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-[#172033] focus:border-brand-500 focus:outline-none"
                />
              </div>
              <div className="sm:col-span-4">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Self-Assessment Score (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={scoreDraft}
                  onChange={(e) => setScoreDraft(e.target.value)}
                  placeholder="0–100"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-[#172033] focus:border-brand-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={saveNotesAndScore}
                  className="mt-2.5 w-full rounded-xl bg-brand-600 px-3 py-2 text-xs font-semibold text-white hover:bg-brand-700"
                >
                  Save Notes & Score
                </button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};
