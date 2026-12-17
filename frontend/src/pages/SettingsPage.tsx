import React, { useEffect, useState } from "react";
import { Plus, Save, UserPlus, Users } from "lucide-react";
import { Card, ErrorBanner, SectionHeader, SuccessBanner } from "../components/CommonUI";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../lib/api";

export const SettingsPage: React.FC = () => {
  const { user, activeProfile, switchProfile, refreshUser } = useAuth();
  const [name, setName] = useState("");
  const [roleLabel, setRoleLabel] = useState("");
  const [education, setEducation] = useState("");
  const [hometown, setHometown] = useState("");
  const [bio, setBio] = useState("");
  const [personalIntro, setPersonalIntro] = useState("");
  const [targetRoles, setTargetRoles] = useState("");
  const [weeklySlots, setWeeklySlots] = useState(2);
  const [dailyGoal, setDailyGoal] = useState(45);

  const [newName, setNewName] = useState("");
  const [newLabel, setNewLabel] = useState("Friend");
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!activeProfile) return;
    setName(activeProfile.name);
    setRoleLabel(activeProfile.role_label);
    setEducation(activeProfile.education);
    setHometown(activeProfile.hometown);
    setBio(activeProfile.bio);
    setPersonalIntro(activeProfile.personal_intro);
    setTargetRoles((activeProfile.target_roles || []).join(", "));
    setWeeklySlots(activeProfile.weekly_walkin_slots);
    setDailyGoal(activeProfile.daily_goal_minutes);
  }, [activeProfile]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProfile) return;
    setError(null);
    setMsg(null);
    try {
      await apiFetch(`/api/profiles/${activeProfile.id}`, {
        method: "PUT",
        body: JSON.stringify({
          name,
          role_label: roleLabel,
          education,
          hometown,
          bio,
          personal_intro: personalIntro,
          target_roles: targetRoles
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          weekly_walkin_slots: Number(weeklySlots),
          daily_goal_minutes: Number(dailyGoal),
        }),
      });
      await refreshUser();
      setMsg("Learner profile updated successfully.");
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleAddProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setError(null);
    setMsg(null);
    try {
      const created = await apiFetch<{ id: number }>("/api/profiles", {
        method: "POST",
        body: JSON.stringify({
          name: newName.trim(),
          role_label: newLabel.trim() || "Learner",
          avatar_color: "#635BFF",
          target_roles: ["Voice Process", "Customer Support"],
          weekly_walkin_slots: 2,
          daily_goal_minutes: 45,
        }),
      });
      setNewName("");
      await refreshUser();
      await switchProfile(created.id);
      setMsg("New isolated learner profile created and activated.");
    } catch (err: any) {
      setError(err.message);
    }
  };

  const inputCls =
    "w-full rounded-xl border border-[#E8EAF2] bg-[#F7F8FC]/60 px-3.5 py-2 text-sm text-[#172033] transition focus:border-[#635BFF] focus:bg-white focus:outline-none";

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Learner Profiles & Workspace Settings"
        subtitle="Manage isolated learner profiles (including Santhosh), update personal introductions, target roles, and daily practice targets."
        badge="Light Studio"
      />

      {error && <ErrorBanner message={error} />}
      {msg && <SuccessBanner message={msg} />}

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="p-6 lg:col-span-8">
          <h2 className="text-base font-bold text-[#172033]">Edit Active Profile: {activeProfile?.name}</h2>
          <form onSubmit={handleSaveProfile} className="mt-4 space-y-4">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#172033]">Display Name</label>
                <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#172033]">Role Label</label>
                <input
                  type="text"
                  value={roleLabel}
                  onChange={(e) => setRoleLabel(e.target.value)}
                  placeholder="Me / My Friend"
                  className={inputCls}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#172033]">Education</label>
                <input
                  type="text"
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  placeholder="e.g., MCA / B.Com / B.Sc"
                  className={inputCls}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#172033]">Hometown</label>
                <input
                  type="text"
                  value={hometown}
                  onChange={(e) => setHometown(e.target.value)}
                  placeholder="e.g., Chennai / Madurai"
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#172033]">
                Target Roles (comma-separated)
              </label>
              <input type="text" value={targetRoles} onChange={(e) => setTargetRoles(e.target.value)} className={inputCls} />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#172033]">
                Personal Self-Introduction Draft
              </label>
              <textarea rows={3} value={personalIntro} onChange={(e) => setPersonalIntro(e.target.value)} className={inputCls} />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#172033]">
                Bio / Learning Focus Note
              </label>
              <textarea rows={2} value={bio} onChange={(e) => setBio(e.target.value)} className={inputCls} />
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#172033]">Weekly Walk-in Slots</label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={weeklySlots}
                  onChange={(e) => setWeeklySlots(Number(e.target.value))}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#172033]">Target Practice (Minutes)</label>
                <input
                  type="number"
                  min={10}
                  max={360}
                  value={dailyGoal}
                  onChange={(e) => setDailyGoal(Number(e.target.value))}
                  className={inputCls}
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#635BFF] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition duration-150 hover:bg-[#5046E5] active:scale-[0.98]"
            >
              <Save className="h-4 w-4" />
              Save Profile Settings
            </button>
          </form>
        </Card>

        <div className="space-y-5 lg:col-span-4">
          <Card className="p-5">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F0EEFF] text-[#635BFF]">
                <Users className="h-4 w-4" />
              </div>
              <h3 className="text-sm font-bold text-[#172033]">Switch Learner Profile</h3>
            </div>
            <p className="mt-1.5 text-xs text-[#64748B]">
              Each learner keeps completely independent scores, speaking clips, and mistake logs.
            </p>
            <div className="mt-3 space-y-2">
              {user?.profiles.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => switchProfile(p.id)}
                  className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition duration-150 ${
                    p.id === activeProfile?.id
                      ? "border-[#635BFF]/40 bg-[#F0EEFF] font-semibold text-[#635BFF] shadow-sm"
                      : "border-[#E8EAF2] bg-white text-[#172033] hover:bg-[#F7F8FC]"
                  }`}
                >
                  <span>{p.name}</span>
                  <span className="text-[11px] text-[#64748B]">{p.role_label}</span>
                </button>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E9F9F4] text-[#0EA5A4]">
                <UserPlus className="h-4 w-4" />
              </div>
              <h3 className="text-sm font-bold text-[#172033]">Add Another Learner Profile</h3>
            </div>
            <form onSubmit={handleAddProfile} className="mt-3 space-y-2.5">
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Learner name"
                className={inputCls}
              />
              <input
                type="text"
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                placeholder="Label (e.g., Study Partner)"
                className={inputCls}
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0EA5A4] px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#0B8D8C]"
              >
                <Plus className="h-3.5 w-3.5" />
                Create Isolated Profile
              </button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};
