import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  BookMarked,
  BookOpen,
  Calendar,
  CheckCircle2,
  Compass,
  Flame,
  Mic,
  Sparkles,
  Target,
  TrendingUp,
  UserCheck,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, EmptyState, ErrorBanner, ProgressBar } from "../components/CommonUI";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../lib/api";
import { DashboardAnalytics } from "../types";

function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export const DashboardPage: React.FC = () => {
  const { activeProfile } = useAuth();
  const [data, setData] = useState<DashboardAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!activeProfile) return;
    let cancelled = false;
    setLoading(true);
    apiFetch<DashboardAnalytics>("/api/analytics/dashboard")
      .then((res) => {
        if (!cancelled) {
          setData(res);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [activeProfile]);

  if (loading) {
    return (
      <div className="space-y-5">
        <div className="h-36 animate-pulse rounded-3xl bg-[#F0EEFF]" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 animate-pulse rounded-2xl bg-white ring-1 ring-[#E8EAF2]" />
          ))}
        </div>
      </div>
    );
  }

  if (error || !data) {
    return <ErrorBanner message={error || "Unable to load dashboard analytics"} />;
  }

  const adaptive = data.adaptive;
  const metrics = adaptive?.measurable_metrics;
  const rec = adaptive?.next_recommendation;
  const rawFirst = (activeProfile?.name || "Learner").split(" ")[0];
  const firstName = rawFirst.charAt(0).toUpperCase() + rawFirst.slice(1);
  const greeting = getTimeGreeting();
  const tasksDone = data.todays_tasks?.filter((t) => t.done).length ?? 0;
  const tasksTotal = data.todays_tasks?.length ?? 0;

  return (
    <div className="space-y-6">
      {/* Welcome & Personalized Gradient Hero Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#635BFF] via-[#7C5CFF] to-[#0EA5A4] p-6 text-white shadow-elevated sm:p-7">
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-14 left-1/3 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{activeProfile?.name || "Learner"}</span>
              <span className="opacity-60">•</span>
              <span>
                {adaptive ? `Adaptive Tier: ${adaptive.difficulty_tier.toUpperCase()}` : "Personal Mastery Hub"}
              </span>
              <span className="opacity-60">•</span>
              <span>{data.streak_days}d Streak</span>
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              {greeting}, {firstName}! Ready to sharpen your English?
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-white/90">
              {adaptive?.teaching_style_note ||
                "Follow your real performance metrics across speaking fluency, grammar foundations, and walk-in interview readiness."}
            </p>
          </div>

          {/* Continue Learning / Recommended Next Lesson Card inside Hero */}
          <div className="shrink-0 rounded-2xl border border-white/25 bg-white/95 p-4 text-[#172033] shadow-elevated backdrop-blur sm:min-w-[300px]">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#635BFF]">
              <Compass className="h-3.5 w-3.5" />
              <span>Continue Learning • Recommended Next</span>
            </div>
            <p className="mt-1 text-sm font-bold text-[#172033]">
              {rec?.title || data.active_day_title || "Speaking & Communication Drill"}
            </p>
            <p className="mt-0.5 line-clamp-2 text-xs text-[#64748B]">
              {rec?.reason || "Pick up right where your active learner profile left off."}
            </p>
            <Link
              to={rec?.route || "/communication"}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition duration-150 hover:brightness-105 active:scale-[0.98]"
            >
              <span>{rec?.cta || "Continue Learning"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Soft Tinted 4 Core Progress Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Grammar Progress Card */}
        <Card interactive className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-block rounded-lg bg-[#F0EEFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#635BFF]">
                Grammar Progress
              </span>
              <p className="mt-2.5 text-2xl font-extrabold text-[#172033]">
                {metrics?.grammar_accuracy !== null && metrics?.grammar_accuracy !== undefined
                  ? `${metrics.grammar_accuracy}%`
                  : `${adaptive?.foundation_passed_count ?? 0}/${adaptive?.foundation_total_count ?? 8}`}
              </p>
              <p className="mt-0.5 text-xs text-[#64748B]">
                {metrics?.grammar_accuracy !== null && metrics?.grammar_accuracy !== undefined
                  ? `Tense accuracy: ${metrics?.tense_accuracy ?? "N/A"}%`
                  : "Foundation checks passed"}
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0EEFF] text-[#635BFF]">
              <BookOpen className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 space-y-1.5">
            <ProgressBar
              value={adaptive?.foundation_passed_count ?? 0}
              max={adaptive?.foundation_total_count ?? 8}
              colorClass="bg-[#635BFF]"
            />
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#64748B]">Foundation checks</span>
              <Link to="/grammar" className="font-semibold text-[#635BFF] hover:underline">
                Practice →
              </Link>
            </div>
          </div>
        </Card>

        {/* Speaking Progress Card */}
        <Card interactive className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-block rounded-lg bg-[#E9F9F4] px-2.5 py-0.5 text-[11px] font-semibold text-[#0EA5A4]">
                Speaking Progress
              </span>
              <p className="mt-2.5 text-2xl font-extrabold text-[#172033]">
                {data.speaking_minutes} min
              </p>
              <p className="mt-0.5 text-xs text-[#64748B]">
                Avg clarity &amp; score:{" "}
                {data.avg_speaking_score !== null && data.avg_speaking_score > 0
                  ? `${data.avg_speaking_score}/100`
                  : "Ready to record"}
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9F9F4] text-[#0EA5A4]">
              <Mic className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 space-y-1.5">
            <ProgressBar value={data.avg_speaking_score ?? 0} max={100} colorClass="bg-[#0EA5A4]" />
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#64748B]">{data.speaking_sessions_count} speaking sessions</span>
              <Link to="/communication" className="font-semibold text-[#0EA5A4] hover:underline">
                Open Studio →
              </Link>
            </div>
          </div>
        </Card>

        {/* Interview Preparation Card */}
        <Card interactive className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-block rounded-lg bg-[#EEF5FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#2563EB]">
                Interview Preparation
              </span>
              <p className="mt-2.5 text-2xl font-extrabold text-[#172033]">
                {metrics?.interview_answer_quality !== null && metrics?.interview_answer_quality !== undefined
                  ? `${metrics.interview_answer_quality}/100`
                  : `${data.mock_interviews_completed} mocks`}
              </p>
              <p className="mt-0.5 text-xs text-[#64748B]">
                Vocab usage:{" "}
                {metrics?.vocabulary_usage !== null && metrics?.vocabulary_usage !== undefined
                  ? `${metrics.vocabulary_usage}%`
                  : "Not assessed yet"}
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF5FF] text-[#2563EB]">
              <UserCheck className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 space-y-1.5">
            <ProgressBar value={data.mock_interview_score ?? 0} max={100} colorClass="bg-[#8B5CF6]" />
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#64748B]">{data.mock_interviews_completed} mocks done</span>
              <Link to="/hr-master" className="font-semibold text-[#635BFF] hover:underline">
                HR Prep →
              </Link>
            </div>
          </div>
        </Card>

        {/* Daily Practice Card */}
        <Card interactive className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-block rounded-lg bg-[#FFF0F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#C0267D]">
                Daily Practice
              </span>
              <p className="mt-2.5 text-2xl font-extrabold text-[#172033]">
                {tasksDone}/{tasksTotal} Tasks
              </p>
              <p className="mt-0.5 text-xs text-[#64748B]">
                Day {data.active_day_number} • {activeProfile?.daily_goal_minutes ?? 45}m daily goal
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0F5] text-[#C0267D]">
              <Flame className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 space-y-1.5">
            <ProgressBar value={tasksDone} max={Math.max(1, tasksTotal)} colorClass="bg-gradient-to-r from-[#8B5CF6] to-[#EC4899]" />
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#64748B]">{adaptive?.active_mistakes_count ?? 0} active mistakes</span>
              <Link to="/seven-day" className="font-semibold text-[#635BFF] hover:underline">
                Today's Plan →
              </Link>
            </div>
          </div>
        </Card>
      </div>

      {/* Recommended Next Lesson + Today's Tasks Strip */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Recommended Next Lesson Details */}
        {rec && (
          <Card className="bg-gradient-to-br from-[#F0EEFF]/70 via-white to-[#EEF5FF]/70 p-5 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#635BFF]">
              <Target className="h-4 w-4" />
              <span>Recommended Next Lesson</span>
            </div>
            <h2 className="mt-2 text-lg font-bold text-[#172033]">{rec.title}</h2>
            <p className="mt-1 text-xs leading-relaxed text-[#64748B]">{rec.reason}</p>
            <div className="mt-3 rounded-xl border border-amber-200/80 bg-[#FFF8EB] px-3.5 py-2.5 text-xs text-[#5C3D0E]">
              <strong className="font-semibold text-amber-800">Tanglish Tip: </strong>
              {rec.tanglish_reason}
            </div>
            <Link
              to={rec.route}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#635BFF] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition duration-150 hover:bg-[#5046E5] active:scale-[0.98]"
            >
              <span>{rec.cta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Card>
        )}

        {/* Daily Practice Checklist */}
        <Card className={`p-5 ${rec ? "lg:col-span-7" : "lg:col-span-12"}`}>
          <div className="flex items-center justify-between border-b border-[#E8EAF2] pb-3">
            <div>
              <h2 className="text-base font-bold text-[#172033]">
                Today's Practice Tasks — Day {data.active_day_number}
              </h2>
              <p className="text-xs text-[#64748B]">{data.active_day_title}</p>
            </div>
            <Link to="/seven-day" className="text-xs font-semibold text-[#635BFF] hover:underline">
              Open Full Schedule →
            </Link>
          </div>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {data.todays_tasks.slice(0, 6).map((t) => (
              <Link
                key={t.id}
                to={t.link || "/seven-day"}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs transition duration-150 hover:-translate-y-0.5 ${
                  t.done
                    ? "border-emerald-200 bg-[#E9F9F4]/70 text-[#172033]"
                    : "border-[#E8EAF2] bg-[#F7F8FC] text-[#172033] hover:border-[#635BFF]/30 hover:bg-white"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 ${t.done ? "text-[#0EA5A4]" : "text-[#CBD5E1]"}`}
                  />
                  <span className="truncate font-medium">{t.label}</span>
                </div>
                <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#64748B] ring-1 ring-[#E8EAF2]">
                  {t.est_min}m
                </span>
              </Link>
            ))}
          </div>
        </Card>
      </div>

      {/* Weakest Skills + Recent Activity Row */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="p-5 lg:col-span-6">
          <div className="flex items-center justify-between border-b border-[#E8EAF2] pb-3">
            <div>
              <h2 className="text-base font-bold text-[#172033]">Weakest Skills &amp; Repeated Mistakes</h2>
              <p className="text-xs text-[#64748B]">
                Detected directly from your writing, speaking &amp; quizzes
              </p>
            </div>
            <Link to="/mistake-analyzer" className="text-xs font-semibold text-[#635BFF] hover:underline">
              Mistake Notebook
            </Link>
          </div>

          <div className="mt-3 space-y-2.5">
            {adaptive?.repeated_mistakes?.length ? (
              adaptive.repeated_mistakes.map((rm) => (
                <Link
                  key={rm.id}
                  to="/mistake-analyzer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-amber-200/80 bg-[#FFF8EB] px-3.5 py-2.5 text-xs transition duration-150 hover:shadow-soft"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-[#172033]">{rm.exact_mistake}</p>
                    <p className="mt-0.5 text-[11px] text-amber-800">{rm.tanglish_explanation}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 font-bold text-amber-800 ring-1 ring-amber-200">
                    {rm.occurrence_count}x
                  </span>
                </Link>
              ))
            ) : adaptive?.weakest_skills?.length ? (
              adaptive.weakest_skills.map((ws) => (
                <Link
                  key={ws.skill}
                  to={ws.route}
                  className="flex items-center justify-between rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] px-3.5 py-2.5 text-xs transition hover:border-[#635BFF]/30 hover:bg-white"
                >
                  <div>
                    <p className="font-semibold text-[#172033]">{ws.skill}</p>
                    <p className="text-[11px] text-[#64748B]">{ws.action}</p>
                  </div>
                  <span className="font-bold text-[#635BFF]">{ws.score}%</span>
                </Link>
              ))
            ) : (
              <EmptyState
                title="Start practicing to build your skill map"
                description="Write a sentence in the Mistake Analyzer, speak on an unexpected question, or take a grammar check."
                action={
                  <Link
                    to="/mistake-analyzer"
                    className="rounded-xl bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#5046E5]"
                  >
                    Open Mistake Analyzer
                  </Link>
                }
              />
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#E8EAF2] pt-3">
            <Link
              to="/speak-without-fear"
              className="flex items-center gap-2 rounded-xl border border-[#E8EAF2] bg-[#F0EEFF]/50 px-3 py-2.5 text-xs font-semibold text-[#172033] transition duration-150 hover:border-[#635BFF]/40 hover:bg-[#F0EEFF]"
            >
              <AlertTriangle className="h-4 w-4 text-[#635BFF]" />
              Speak Without Fear
            </Link>
            <Link
              to="/conversation-simulator"
              className="flex items-center gap-2 rounded-xl border border-[#E8EAF2] bg-[#E9F9F4]/60 px-3 py-2.5 text-xs font-semibold text-[#172033] transition duration-150 hover:border-[#0EA5A4]/40 hover:bg-[#E9F9F4]"
            >
              <BookMarked className="h-4 w-4 text-[#0EA5A4]" />
              Real Conversations
            </Link>
          </div>
        </Card>

        {/* Recent Activity Chart */}
        <Card className="p-5 lg:col-span-6">
          <div className="flex items-center justify-between border-b border-[#E8EAF2] pb-3">
            <div>
              <h2 className="text-base font-bold text-[#172033]">Recent Activity</h2>
              <p className="text-xs text-[#64748B]">Tracked directly from your saved database sessions</p>
            </div>
            <TrendingUp className="h-4 w-4 text-[#635BFF]" />
          </div>

          <div className="mt-4 h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.activity_timeline}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8EAF2" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#64748B" }} />
                <YAxis tick={{ fontSize: 11, fill: "#64748B" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    borderColor: "#E8EAF2",
                    borderRadius: "12px",
                    color: "#172033",
                    boxShadow: "0 10px 25px -5px rgba(23, 32, 51, 0.08)",
                  }}
                />
                <Bar dataKey="speaking_min" name="Speaking (min)" fill="#635BFF" radius={[6, 6, 0, 0]} />
                <Bar dataKey="quizzes" name="Quizzes" fill="#0EA5A4" radius={[6, 6, 0, 0]} />
                <Bar dataKey="interviews" name="Interviews / Conv" fill="#8B5CF6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Bottom Row: Walk-ins & Concept Mastery */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="p-5 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#E8EAF2] pb-3">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#635BFF]" />
              <h2 className="text-base font-bold text-[#172033]">Walk-in Interview Slots</h2>
            </div>
            <Link to="/walkin-planner" className="text-xs font-semibold text-[#635BFF] hover:underline">
              Manage Walk-ins
            </Link>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {data.upcoming_walkins.slice(0, 4).map((w) => (
              <Link
                key={w.id}
                to="/walkin-planner"
                className="rounded-2xl border border-[#E8EAF2] bg-[#F7F8FC] p-3.5 transition duration-150 hover:-translate-y-0.5 hover:border-[#635BFF]/35 hover:bg-white hover:shadow-soft"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-[#635BFF]">
                    {w.slot_label}
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold capitalize text-[#64748B] ring-1 ring-[#E8EAF2]">
                    {w.status}
                  </span>
                </div>
                <p className="mt-1.5 truncate text-sm font-bold text-[#172033]">{w.company_name}</p>
                <p className="truncate text-xs text-[#64748B]">{w.job_role}</p>
                <div className="mt-3 flex items-center justify-between text-[11px] text-[#64748B]">
                  <span>{w.interview_datetime || "Set date & venue"}</span>
                  <span className="font-semibold text-[#172033]">
                    Checklist {w.checklist_done}/{w.checklist_total}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Card>

        <Card className="p-5 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-[#E8EAF2] pb-3">
            <h2 className="text-base font-bold text-[#172033]">Mastered vs Needs Repetition</h2>
            <Link to="/analytics" className="text-xs font-semibold text-[#635BFF] hover:underline">
              Full 11-Metric Report
            </Link>
          </div>
          <div className="mt-3 space-y-3 text-xs">
            <div>
              <p className="font-semibold text-[#0EA5A4]">
                Mastered Concepts ({adaptive?.mastered_concepts?.length ?? 0})
              </p>
              {adaptive?.mastered_concepts?.length ? (
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {adaptive.mastered_concepts.slice(0, 8).map((c) => (
                    <span
                      key={c}
                      className="rounded-full bg-[#E9F9F4] px-2.5 py-0.5 font-medium capitalize text-[#0EA5A4] ring-1 ring-[#0EA5A4]/20"
                    >
                      {c.replace(/-/g, " ")}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-1 text-[#64748B]">Score ≥80% on topics to verify mastery.</p>
              )}
            </div>

            <div>
              <p className="font-semibold text-amber-700">
                Needs Repetition ({adaptive?.needs_repetition?.length ?? 0})
              </p>
              {adaptive?.needs_repetition?.length ? (
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {adaptive.needs_repetition.map((nr) => (
                    <span
                      key={nr.slug}
                      className="rounded-full bg-[#FFF8EB] px-2.5 py-0.5 font-medium text-amber-900 ring-1 ring-amber-200"
                    >
                      {nr.slug.replace("grammar-", "").replace(/-/g, " ")} ({nr.score}%)
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-1 text-[#64748B]">No low-scoring concepts pending repetition.</p>
              )}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
