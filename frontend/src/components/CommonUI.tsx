import React, { useEffect } from "react";
import { AlertCircle, CheckCircle2, Info, Sparkles, Volume2, X } from "lucide-react";

export const Card: React.FC<{
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
}> = ({ children, className = "", interactive = false }) => (
  <div
    className={`rounded-2xl border border-[#E8EAF2] bg-white shadow-soft transition-all duration-200 ${
      interactive
        ? "hover:-translate-y-0.5 hover:scale-[1.01] hover:border-[#635BFF]/35 hover:shadow-elevated"
        : ""
    } ${className}`}
  >
    {children}
  </div>
);

export const ProgressBar: React.FC<{
  value: number;
  max?: number;
  colorClass?: string;
  className?: string;
}> = ({
  value,
  max = 100,
  colorClass = "bg-gradient-to-r from-[#635BFF] via-[#8B5CF6] to-[#0EA5A4]",
  className = "",
}) => {
  const pct = Math.min(100, Math.max(0, Math.round((value / Math.max(1, max)) * 100)));
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-[#F0EEFF] ${className}`}>
      <div
        className={`h-full rounded-full transition-all duration-500 ease-out ${colorClass}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
};

export const SectionHeader: React.FC<{
  title: string;
  subtitle?: string;
  badge?: string;
  right?: React.ReactNode;
}> = ({ title, subtitle, badge, right }) => (
  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-2.5">
        <h1 className="text-xl font-bold tracking-tight text-[#172033] sm:text-2xl">{title}</h1>
        {badge && (
          <span className="inline-flex items-center rounded-full bg-[#F0EEFF] px-3 py-0.5 text-xs font-semibold text-[#635BFF] ring-1 ring-inset ring-[#635BFF]/20">
            {badge}
          </span>
        )}
      </div>
      {subtitle && <p className="mt-1 text-sm leading-relaxed text-[#64748B] sm:text-base">{subtitle}</p>}
    </div>
    {right && <div className="flex shrink-0 flex-wrap items-center gap-2">{right}</div>}
  </div>
);

export const TanglishBox: React.FC<{
  title?: string;
  text: string;
}> = ({ title = "Tanglish Guide", text }) => (
  <div className="rounded-xl border border-amber-200/90 bg-[#FFF8EB] px-4 py-3.5 text-sm text-[#5C3D0E] sm:text-[0.98rem]">
    <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-amber-700">
      <Info className="h-3.5 w-3.5 shrink-0" />
      <span>{title}</span>
    </div>
    <p className="leading-relaxed">{text}</p>
  </div>
);

export const StatTile: React.FC<{
  label: string;
  value: string | number;
  hint?: string;
  icon: React.ReactNode;
  accent?: "blue" | "teal" | "indigo" | "amber";
}> = ({ label, value, hint, icon, accent = "indigo" }) => {
  const accentMap = {
    blue: "bg-[#EEF5FF] text-[#2563EB] ring-1 ring-[#BFDBFE]/80",
    teal: "bg-[#E9F9F4] text-[#0EA5A4] ring-1 ring-[#0EA5A4]/25",
    indigo: "bg-[#F0EEFF] text-[#635BFF] ring-1 ring-[#635BFF]/20",
    amber: "bg-[#FFF0F5] text-[#C0267D] ring-1 ring-pink-200",
  };
  return (
    <Card interactive className="p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">{label}</p>
          <p className="mt-1.5 text-2xl font-bold tracking-tight text-[#172033]">{value}</p>
          {hint && <p className="mt-1 text-xs text-[#64748B]">{hint}</p>}
        </div>
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 ${accentMap[accent]}`}>
          {icon}
        </div>
      </div>
    </Card>
  );
};

export const SpeakAloudButton: React.FC<{
  text: string;
  rate?: number;
  label?: string;
}> = ({ text, rate = 0.95, label = "Listen" }) => {
  const [speaking, setSpeaking] = React.useState(false);
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;

  const handlePlay = () => {
    if (!supported || !text.trim()) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = rate;
    utter.onstart = () => setSpeaking(true);
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utter);
  };

  if (!supported) {
    return (
      <span className="inline-flex items-center gap-1 rounded-lg border border-[#E8EAF2] bg-[#F7F8FC] px-2.5 py-1 text-xs text-[#64748B]">
        Audio TTS unsupported in this browser
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={handlePlay}
      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8EAF2] bg-white px-3 py-1.5 text-xs font-semibold text-[#172033] shadow-sm transition-all duration-150 hover:border-[#635BFF]/40 hover:bg-[#F0EEFF] hover:text-[#635BFF] active:scale-[0.98]"
    >
      <Volume2 className={`h-3.5 w-3.5 ${speaking ? "animate-pulse text-[#635BFF]" : ""}`} />
      <span>{speaking ? "Playing..." : label}</span>
    </button>
  );
};

export const EmptyState: React.FC<{
  title: string;
  description: string;
  action?: React.ReactNode;
}> = ({ title, description, action }) => (
  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#D8DCEB] bg-[#F7F8FC]/80 px-6 py-10 text-center">
    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F0EEFF] text-[#635BFF]">
      <Sparkles className="h-5 w-5" />
    </div>
    <h3 className="mt-3 text-base font-semibold text-[#172033]">{title}</h3>
    <p className="mt-1 max-w-md text-sm leading-relaxed text-[#64748B]">{description}</p>
    {action && <div className="mt-4">{action}</div>}
  </div>
);

export const ErrorBanner: React.FC<{ message: string }> = ({ message }) => (
  <div
    role="alert"
    className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-[#FFF0F5] px-4 py-3 text-sm text-rose-800"
  >
    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
    <span>{message}</span>
  </div>
);

export const SuccessBanner: React.FC<{ message: string }> = ({ message }) => (
  <div
    role="status"
    className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-[#E9F9F4] px-4 py-3 text-sm text-emerald-900"
  >
    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0EA5A4]" />
    <span>{message}</span>
  </div>
);

export const Modal: React.FC<{
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}> = ({ open, onClose, title, children }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#172033]/35 p-4 backdrop-blur-sm transition-opacity duration-200"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="animate-dropdown-enter w-full max-w-lg rounded-2xl border border-[#E8EAF2] bg-white p-6 shadow-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E8EAF2] pb-3">
          <h3 className="text-base font-bold text-[#172033]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-[#64748B] transition hover:bg-[#F7F8FC] hover:text-[#172033]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
};
