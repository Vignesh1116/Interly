import React, { useEffect, useState } from "react";
import { Calendar, CheckCircle2, Circle, Plus, Save, Trash2 } from "lucide-react";
import { Card, ErrorBanner, ProgressBar, SectionHeader, SuccessBanner } from "../components/CommonUI";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../lib/api";
import { WalkInItem } from "../types";

export const WalkinPlannerPage: React.FC = () => {
  const { activeProfile } = useAuth();
  const [walkins, setWalkins] = useState<WalkInItem[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [draft, setDraft] = useState<WalkInItem | null>(null);
  const [skillInput, setSkillInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadWalkins = async (preferId?: number) => {
    try {
      const rows = await apiFetch<WalkInItem[]>("/api/walkins");
      setWalkins(rows);
      const target =
        rows.find((w) => w.id === (preferId ?? selectedId)) || rows[0] || null;
      if (target) {
        setSelectedId(target.id);
        setDraft(target);
        setSkillInput((target.required_skills_json || []).join(", "));
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  useEffect(() => {
    if (activeProfile) loadWalkins();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeProfile]);

  const handleSelect = (item: WalkInItem) => {
    setSelectedId(item.id);
    setDraft(item);
    setSkillInput((item.required_skills_json || []).join(", "));
    setMsg(null);
  };

  const handleCreateSlot = async () => {
    setError(null);
    const created = await apiFetch<{ id: number }>("/api/walkins", {
      method: "POST",
      body: JSON.stringify({
        slot_label: `Walk-in Slot #${walkins.length + 1}`,
        status: "planned",
      }),
    });
    await loadWalkins(created.id);
  };

  const handleDeleteSlot = async (id: number) => {
    await apiFetch(`/api/walkins/${id}`, { method: "DELETE" });
    setSelectedId(null);
    await loadWalkins();
  };

  const handleSave = async () => {
    if (!draft) return;
    setSaving(true);
    setError(null);
    setMsg(null);
    try {
      const skills = skillInput
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      await apiFetch(`/api/walkins/${draft.id}`, {
        method: "PUT",
        body: JSON.stringify({
          slot_label: draft.slot_label,
          company_name: draft.company_name,
          job_role: draft.job_role,
          interview_datetime: draft.interview_datetime,
          location: draft.location,
          job_description: draft.job_description,
          expected_salary: draft.expected_salary,
          shift_details: draft.shift_details,
          required_skills_json: skills,
          checklist_json: draft.checklist_json,
          status: draft.status,
          outcome: draft.outcome,
          questions_asked_json: draft.questions_asked_json,
          reflection_json: draft.reflection_json,
        }),
      });
      setMsg("Walk-in interview details, checklist, and reflection saved.");
      await loadWalkins(draft.id);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const toggleChecklist = (chkId: string) => {
    if (!draft) return;
    const updated = draft.checklist_json.map((c) =>
      c.id === chkId ? { ...c, done: !c.done } : c
    );
    setDraft({ ...draft, checklist_json: updated });
  };

  const inputCls =
    "w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-[#172033] focus:border-brand-500 focus:outline-none";

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Walk-in Interview Readiness Planner"
        subtitle="Plan your 2 weekly walk-in interviews with complete job details, an 8-point preparation checklist, and post-interview reflection."
        badge={`${walkins.length} Slots`}
        right={
          <button
            type="button"
            onClick={handleCreateSlot}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-700 active:scale-[0.98]"
          >
            <Plus className="h-4 w-4" />
            Add Walk-in Slot
          </button>
        }
      />

      {error && <ErrorBanner message={error} />}
      {msg && <SuccessBanner message={msg} />}

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-4">
          {walkins.map((w) => {
            const doneChk = (w.checklist_json || []).filter((c) => c.done).length;
            const totalChk = (w.checklist_json || []).length;
            return (
              <div
                key={w.id}
                onClick={() => handleSelect(w)}
                className={`cursor-pointer rounded-2xl border p-4 transition ${
                  selectedId === w.id
                    ? "border-brand-600 bg-brand-50/60 ring-1 ring-brand-600"
                    : "border-[#E8EAF2] bg-white hover:bg-[#F7F8FC]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-brand-700">
                    <Calendar className="mr-1 inline h-3.5 w-3.5" />
                    {w.slot_label}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold capitalize text-slate-700">
                    {w.status}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-[#172033]">
                  {w.company_name || "Unassigned Company"}
                </p>
                <p className="text-xs text-[#64748B]">
                  {w.job_role || "Tap to add role details"}
                </p>
                <div className="mt-2.5">
                  <div className="mb-1 flex justify-between text-[11px] text-[#64748B]">
                    <span>Prep Checklist</span>
                    <span>{doneChk}/{totalChk}</span>
                  </div>
                  <ProgressBar value={doneChk} max={Math.max(1, totalChk)} colorClass="bg-emerald-500" />
                </div>
              </div>
            );
          })}
        </div>

        {draft && (
          <Card className="space-y-5 p-5 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-[#172033]">{draft.slot_label} Details</h2>
              <div className="flex gap-2">
                {walkins.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleDeleteSlot(draft.id)}
                    className="inline-flex items-center gap-1 rounded-xl border border-rose-200 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                )}
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSave}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
                >
                  <Save className="h-3.5 w-3.5" />
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Slot Title</label>
                <input type="text" value={draft.slot_label} onChange={(e) => setDraft({ ...draft, slot_label: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Status</label>
                <select value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value })} className={inputCls}>
                  <option value="planned">Planned</option>
                  <option value="preparing">Preparing</option>
                  <option value="attended">Attended</option>
                  <option value="selected">Selected</option>
                  <option value="rejected">Rejected / Feedback Logged</option>
                  <option value="rescheduled">Rescheduled</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Company Name</label>
                <input type="text" value={draft.company_name} onChange={(e) => setDraft({ ...draft, company_name: e.target.value })} placeholder="e.g., Omega Healthcare / Sutherland" className={inputCls} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Job Role</label>
                <input type="text" value={draft.job_role} onChange={(e) => setDraft({ ...draft, job_role: e.target.value })} placeholder="e.g., AR Caller / Voice Process" className={inputCls} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Date & Time</label>
                <input type="text" value={draft.interview_datetime} onChange={(e) => setDraft({ ...draft, interview_datetime: e.target.value })} placeholder="e.g., Friday, 10:00 AM" className={inputCls} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Venue / Location</label>
                <input type="text" value={draft.location} onChange={(e) => setDraft({ ...draft, location: e.target.value })} placeholder="e.g., Tidel Park, Taramani, Chennai" className={inputCls} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Expected Salary</label>
                <input type="text" value={draft.expected_salary} onChange={(e) => setDraft({ ...draft, expected_salary: e.target.value })} placeholder="e.g., 2.4 LPA – 3.0 LPA" className={inputCls} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Shift Details</label>
                <input type="text" value={draft.shift_details} onChange={(e) => setDraft({ ...draft, shift_details: e.target.value })} placeholder="e.g., US Night Shift / Rotational" className={inputCls} />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Required Skills (comma-separated)
              </label>
              <input type="text" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} placeholder="Spoken English, Active Listening, RCM Basics, 35 WPM Typing" className={inputCls} />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Job Description Notes
              </label>
              <textarea rows={2} value={draft.job_description} onChange={(e) => setDraft({ ...draft, job_description: e.target.value })} placeholder="Paste key responsibilities or recruiter notes..." className={inputCls} />
            </div>

            <div className="border-t border-slate-100 pt-4">
              <h3 className="text-sm font-bold text-[#172033]">Pre-Interview Preparation Checklist</h3>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {draft.checklist_json.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => toggleChecklist(c.id)}
                    className="flex items-center gap-2 rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] px-3 py-2 text-left text-xs"
                  >
                    {c.done ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    ) : (
                      <Circle className="h-4 w-4 shrink-0 text-slate-400" />
                    )}
                    <span className={c.done ? "text-slate-400 line-through" : "font-medium text-slate-800"}>
                      {c.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 border-t border-slate-100 pt-4">
              <h3 className="text-sm font-bold text-[#172033]">Post-Interview Outcome & Reflection</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Outcome</label>
                  <input type="text" value={draft.outcome} onChange={(e) => setDraft({ ...draft, outcome: e.target.value })} placeholder="e.g., Cleared HR, awaiting Ops round" className={inputCls} />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">How Was My Communication?</label>
                  <input
                    type="text"
                    value={draft.reflection_json?.communication_rating || ""}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        reflection_json: { ...draft.reflection_json, communication_rating: e.target.value },
                      })
                    }
                    placeholder="e.g., Confident on intro, paused on salary question"
                    className={inputCls}
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Questions Asked in Interview
                </label>
                <textarea
                  rows={2}
                  value={draft.reflection_json?.questions_asked || ""}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      reflection_json: { ...draft.reflection_json, questions_asked: e.target.value },
                    })
                  }
                  placeholder="List actual questions the panel asked..."
                  className={inputCls}
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Which Questions Were Difficult?
                  </label>
                  <textarea
                    rows={2}
                    value={draft.reflection_json?.difficult_questions || ""}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        reflection_json: { ...draft.reflection_json, difficult_questions: e.target.value },
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    What To Improve Before Next Walk-in?
                  </label>
                  <textarea
                    rows={2}
                    value={draft.reflection_json?.improvement_plan || ""}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        reflection_json: { ...draft.reflection_json, improvement_plan: e.target.value },
                      })
                    }
                    className={inputCls}
                  />
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};
