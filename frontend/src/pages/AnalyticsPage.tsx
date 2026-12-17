import React, { useEffect, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, EmptyState, ErrorBanner, ProgressBar, SectionHeader } from "../components/CommonUI";
import { useAuth } from "../context/AuthContext";
import { apiFetch } from "../lib/api";
import { DashboardAnalytics } from "../types";

export const AnalyticsPage: React.FC = () => {
  const { activeProfile } = useAuth();
  const [data, setData] = useState<DashboardAnalytics | null>(null);
  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [speeches, setSpeeches] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!activeProfile) return;
    Promise.all([
      apiFetch<DashboardAnalytics>("/api/analytics/dashboard"),
      apiFetch<any[]>("/api/quizzes/history?limit=15"),
      apiFetch<any[]>("/api/speaking/history?limit=15"),
    ])
      .then(([d, q, s]) => {
        setData(d);
        setQuizzes(q);
        setSpeeches(s);
      })
      .catch((err) => setError(err.message));
  }, [activeProfile]);

  if (error) return <ErrorBanner message={error} />;
  if (!data) return <div className="h-64 animate-pulse rounded-2xl bg-[#F0EEFF]" />;

  const m = data.adaptive?.measurable_metrics;
  const fmt = (val: number | null | undefined, suffix = "%") =>
    val !== null && val !== undefined ? `${val}${suffix}` : "Not assessed yet";

  const elevenMetrics: [string, string, number | null, string][] = [
    ["1. Grammar Accuracy", fmt(m?.grammar_accuracy), m?.grammar_accuracy ?? null, "bg-[#F0EEFF]"],
    ["2. Sentence Formation", fmt(m?.sentence_formation_accuracy), m?.sentence_formation_accuracy ?? null, "bg-[#EEF5FF]"],
    ["3. Tense Accuracy", fmt(m?.tense_accuracy), m?.tense_accuracy ?? null, "bg-[#E9F9F4]"],
    ["4. Vocabulary Usage", fmt(m?.vocabulary_usage), m?.vocabulary_usage ?? null, "bg-[#FFF0F5]"],
    ["5. Writing Quality", fmt(m?.writing_quality, "/100"), m?.writing_quality ?? null, "bg-[#F0EEFF]"],
    ["6. Speaking Duration", `${m?.speaking_duration_min ?? data.speaking_minutes} min`, null, "bg-[#EEF5FF]"],
    ["7. Topic Completion", `${m?.topic_completion_count ?? data.topics_completed} completed`, null, "bg-[#E9F9F4]"],
    ["8. Listening Comprehension", fmt(m?.listening_comprehension), m?.listening_comprehension ?? null, "bg-[#FFF0F5]"],
    ["9. Repeated Mistakes", `${m?.repeated_mistakes_count ?? 0} active`, null, "bg-[#FFF8EB]"],
    ["10. Interview Answer Quality", fmt(m?.interview_answer_quality, "/100"), m?.interview_answer_quality ?? null, "bg-[#F0EEFF]"],
    ["11. Independent Response", fmt(m?.independent_response_ability, "/100"), m?.independent_response_ability ?? null, "bg-[#E9F9F4]"],
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        title={`Measurable Progress Report — ${activeProfile?.name || ""}`}
        subtitle="Real performance metrics computed exclusively from your completed exercises, analyzer logs, quizzes, and conversations."
        badge={data.adaptive ? `Teaching Mode: ${data.adaptive.teaching_style.replace(/_/g, " ")}` : undefined}
      />

      <Card className="p-5 sm:p-6">
        <h2 className="text-base font-bold text-[#172033]">11 Core Communication &amp; Interview Metrics</h2>
        <p className="mt-0.5 text-xs text-[#64748B]">
          Metrics remain 'Not assessed yet' until you genuinely complete an exercise in that area — zero simulated numbers.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {elevenMetrics.map(([label, value, pct, tint]) => (
            <div
              key={label}
              className="rounded-2xl border border-[#E8EAF2] bg-white p-3.5 shadow-soft transition duration-150 hover:-translate-y-0.5 hover:border-[#635BFF]/30"
            >
              <span className={`inline-block rounded-lg px-2 py-0.5 text-[11px] font-semibold text-[#172033] ${tint}`}>
                {label}
              </span>
              <p className="mt-2 text-lg font-bold text-[#172033]">{value}</p>
              {pct !== null && <ProgressBar value={pct} className="mt-2" />}
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="text-base font-bold text-[#172033]">Typing Speed &amp; Accuracy Trend</h2>
          <p className="text-xs text-[#64748B]">Tracked across 1m, 3m, and 5m tests</p>
          <div className="mt-4 h-56 w-full">
            {data.typing_trend.length === 0 ? (
              <EmptyState title="No typing data yet" description="Take a typing test in the Typing & Email Lab to plot your WPM progress." />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.typing_trend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8EAF2" />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#64748B" }} />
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
                  <Line type="monotone" dataKey="wpm" name="WPM" stroke="#635BFF" strokeWidth={2.5} />
                  <Line type="monotone" dataKey="accuracy" name="Accuracy %" stroke="#0EA5A4" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="text-base font-bold text-[#172033]">Weak-Topic &amp; Mistake Frequency</h2>
          <p className="text-xs text-[#64748B]">Recurring grammar rules and missed quiz topics</p>
          <div className="mt-4 space-y-2.5">
            {data.weak_areas.length === 0 ? (
              <EmptyState
                title="No weak topics detected yet"
                description="Complete grammar, aptitude, or speaking sessions to uncover targeted revision areas."
              />
            ) : (
              data.weak_areas.map((w) => (
                <div
                  key={w.topic}
                  className="flex items-center justify-between rounded-xl border border-amber-200/80 bg-[#FFF8EB] px-3.5 py-2.5 text-xs"
                >
                  <span className="font-semibold text-[#172033]">{w.topic}</span>
                  <span className="font-bold text-amber-800">{w.occurrences}x</span>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="text-sm font-bold text-[#172033]">Recent Quizzes ({quizzes.length})</h3>
          <div className="mt-3 space-y-2">
            {quizzes.length === 0 ? (
              <p className="text-xs text-[#64748B]">No quizzes submitted yet.</p>
            ) : (
              quizzes.map((q) => (
                <div
                  key={q.id}
                  className="flex items-center justify-between rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <p className="font-semibold text-[#172033]">
                      {q.category.toUpperCase()} — {q.topic}
                    </p>
                    <p className="text-[11px] text-[#64748B]">{new Date(q.created_at).toLocaleString()}</p>
                  </div>
                  <span className="font-bold text-[#635BFF]">{q.accuracy_pct}%</span>
                </div>
              ))
            )}
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="text-sm font-bold text-[#172033]">
            Recent Speaking &amp; Independent Responses ({speeches.length})
          </h3>
          <div className="mt-3 space-y-2">
            {speeches.length === 0 ? (
              <p className="text-xs text-[#64748B]">No speaking recordings submitted yet.</p>
            ) : (
              speeches.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] px-3.5 py-2.5 text-xs"
                >
                  <div className="truncate pr-2">
                    <p className="truncate font-semibold text-[#172033]">{s.topic_title}</p>
                    <p className="text-[11px] text-[#64748B]">
                      {s.duration_sec}s • Fillers: {s.filler_words_count}
                    </p>
                  </div>
                  <span className="shrink-0 font-bold text-[#0EA5A4]">{s.overall_score}/100</span>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};
