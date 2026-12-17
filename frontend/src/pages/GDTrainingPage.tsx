import React, { useState } from "react";
import { MessageSquare, Users } from "lucide-react";
import { Card, SectionHeader, SpeakAloudButton, TanglishBox } from "../components/CommonUI";
import { SpeakingRecorder } from "../components/SpeakingRecorder";
import { useAuth } from "../context/AuthContext";

export const GDTrainingPage: React.FC = () => {
  const { contentOverview } = useAuth();
  const [selectedTopicIdx, setSelectedTopicIdx] = useState(0);

  if (!contentOverview) {
    return <div className="h-64 animate-pulse rounded-2xl bg-[#F0EEFF]" />;
  }

  const { topics, phrases } = contentOverview.gd;
  const activeTopic = topics[selectedTopicIdx] || topics[0];

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Group Discussion (GD) Training"
        subtitle="Learn how to initiate, enter an ongoing discussion, agree or disagree politely, handle interruptions, and conclude with impact."
        badge={`${topics.length} GD Topics`}
      />

      <Card className="p-5">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Users className="h-4 w-4 text-brand-600" />
          <h2 className="text-base font-bold text-[#172033]">7-Stage GD Communication Phrase Bank</h2>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {phrases.map((p: any) => (
            <div
              key={p.stage}
              className="rounded-xl border border-[#E8EAF2] bg-[#F7F8FC] p-3.5 text-xs"
            >
              <p className="font-bold text-navy-900">{p.stage}</p>
              <p className="mt-1 text-amber-900">{p.tanglish}</p>
              <ul className="mt-2 space-y-1 text-slate-700">
                {p.phrases.map((ph: string, i: number) => (
                  <li
                    key={i}
                    className="rounded-lg bg-white px-2.5 py-1.5 ring-1 ring-[#E8EAF2]"
                  >
                    "{ph}"
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="p-3 lg:col-span-4">
          <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-[#64748B]">
            Select GD Topic
          </p>
          <div className="space-y-1">
            {topics.map((t: any, idx: number) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedTopicIdx(idx)}
                className={`w-full rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition ${
                  selectedTopicIdx === idx
                    ? "bg-brand-600 text-white shadow-sm"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {idx + 1}. {t.title}
              </button>
            ))}
          </div>
        </Card>

        {activeTopic && (
          <Card className="space-y-4 p-5 lg:col-span-8">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-brand-600" />
                <h3 className="text-lg font-bold text-[#172033]">{activeTopic.title}</h3>
              </div>
              <SpeakAloudButton text={activeTopic.title} label="Hear Topic" />
            </div>

            <TanglishBox title="GD Strategy (Tanglish)" text={activeTopic.tanglish} />

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 text-xs">
                <p className="font-bold text-emerald-900">Supporting / Pro Points</p>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-700">
                  {activeTopic.for_points.map((pt: string, i: number) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5 text-xs">
                <p className="font-bold text-amber-900">Counter / Challenge Points</p>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-700">
                  {activeTopic.against_points.map((pt: string, i: number) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>

            <SpeakingRecorder
              mode="gd"
              topicId={activeTopic.id}
              topicTitle={`GD: ${activeTopic.title}`}
              prompt="Give a 60-second GD entry: greet the group, state your point, give an example, and invite others politely."
              defaultTargetSec={60}
              allowDurationSelect={true}
              enablePrepTimer={true}
              frameworkMode={true}
            />
          </Card>
        )}
      </div>
    </div>
  );
};
