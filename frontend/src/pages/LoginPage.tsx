import React, { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Briefcase,
  CheckCircle2,
  Lock,
  Mail,
  MessageCircle,
  Mic,
  ShieldCheck,
  Sparkles,
  Target,
  User,
  Users,
} from "lucide-react";
import { ErrorBanner } from "../components/CommonUI";
import { useAuth } from "../context/AuthContext";

const COACH_PREVIEWS = [
  {
    id: "intro",
    label: "HR Self-Intro",
    prompt: "Tell me about yourself after MCA.",
    raw: "I am Vignesh. I did MCA. Now I searching Non-IT job for communication growth.",
    tanglish: "'I am searching' (present continuous) + 'looking for an opportunity' sounds much cleaner than literal Tamil-to-English.",
    polished:
      "I am Vignesh, an MCA graduate passionate about customer interaction and structured communication, looking to build my career in a dynamic Non-IT role.",
  },
  {
    id: "ar",
    label: "AR Caller",
    prompt: "Why was this insurance claim denied?",
    raw: "I calling to check why claim not paid yesterday.",
    tanglish: "Phone etiquette-la 'I am calling regarding...' + 'could you help clarify' polite-a irukum.",
    polished:
      "Good morning, I am calling regarding claim #4821 for date of service 04/12. Could you please clarify the denial reason and the next steps for reprocessing?",
  },
  {
    id: "grammar",
    label: "Grammar Fix",
    prompt: "Fix past tense & subject-verb agreement",
    raw: "Yesterday my friend Santhosh go to walk-in interview and he didn't knew what to tell.",
    tanglish: "'Yesterday' vandha Past tense ('went'), plus 'didn't' pakkathula eppovum V1 ('know') dhaan varanum.",
    polished:
      "Yesterday my friend Santhosh went to a walk-in interview, and he wasn't sure how to structure his response spontaneously.",
  },
];

export const LoginPage: React.FC = () => {
  const { login, register, demoLogin } = useAuth();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [activePreviewId, setActivePreviewId] = useState<string>("intro");
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const activePreview = COACH_PREVIEWS.find((p) => p.id === activePreviewId) || COACH_PREVIEWS[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setBusy(true);
    try {
      if (mode === "login") {
        await login(email, password);
      } else {
        await register(email, fullName, password);
      }
    } catch (error: any) {
      setErr(error.message || "Authentication failed");
    } finally {
      setBusy(false);
    }
  };

  const handleDemo = async () => {
    setErr(null);
    setBusy(true);
    try {
      await demoLogin();
    } catch (error: any) {
      setErr(error.message || "Failed to enter demo workspace");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="hero-light-backdrop min-h-screen text-[#172033]">
      {/* Crisp Light Navbar */}
      <header className="sticky top-0 z-20 border-b border-[#E8EAF2] bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#635BFF] via-[#8B5CF6] to-[#0EA5A4] text-xs font-extrabold text-white shadow-sm">
              JP
            </div>
            <div className="flex items-center gap-2">
              <span className="text-base font-extrabold tracking-tight text-[#172033]">JobReady Pro</span>
              <span className="hidden rounded-full bg-[#E9F9F4] px-2.5 py-0.5 text-[11px] font-semibold text-[#0EA5A4] sm:inline-block">
                Tanglish → Fluent English
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-xs font-semibold text-[#64748B] md:flex">
            <a href="#coach-preview" className="transition hover:text-[#635BFF]">
              Live Coach Preview
            </a>
            <a href="#modules" className="transition hover:text-[#635BFF]">
              Learning Modules
            </a>
            <a href="#walkin-tracks" className="transition hover:text-[#635BFF]">
              Walk-in Role Tracks
            </a>
          </nav>

          <button
            type="button"
            disabled={busy}
            onClick={handleDemo}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition duration-150 hover:bg-[#5046E5] active:scale-[0.98] disabled:opacity-50"
          >
            <span>Open Workspace</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      {/* Main Hero */}
      <main className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-8 lg:pt-12">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Hero Column */}
          <div className="space-y-7 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E8EAF2] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#635BFF] shadow-soft">
              <Sparkles className="h-3.5 w-3.5 text-[#0EA5A4]" />
              <span>English Communication &amp; Walk-in Interview Mastery</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#172033] sm:text-5xl">
                Think in English.{" "}
                <span className="bg-gradient-to-r from-[#635BFF] via-[#8B5CF6] to-[#0EA5A4] bg-clip-text text-transparent">
                  Speak With Confidence.
                </span>
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[#64748B]">
                Stop memorizing scripted lines or translating every sentence from Tamil. Master{" "}
                <strong className="font-semibold text-[#172033]">natural Tanglish-guided English</strong>, spontaneous speaking, grammar accuracy, and real interviews across{" "}
                <strong className="font-semibold text-[#172033]">
                  AR Caller, US Healthcare RCM, Voice, Non-Voice, Customer &amp; Technical Support
                </strong>{" "}
                — with isolated progress for both Vignesh and Santhosh.
              </p>
            </div>

            {/* Interactive Live Coach Preview */}
            <div
              id="coach-preview"
              className="gradient-border-card rounded-2xl p-5 shadow-elevated"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8EAF2] pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#0EA5A4]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#172033]">
                    Live Tanglish → Natural English Coach Preview
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {COACH_PREVIEWS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActivePreviewId(item.id)}
                      className={`rounded-xl px-3 py-1 text-xs font-semibold transition duration-150 ${
                        activePreviewId === item.id
                          ? "bg-[#635BFF] text-white shadow-sm"
                          : "bg-[#F7F8FC] text-[#64748B] hover:bg-[#F0EEFF] hover:text-[#635BFF]"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <p className="text-xs font-semibold text-[#64748B]">
                  Scenario: <span className="text-[#172033]">{activePreview.prompt}</span>
                </p>

                <div className="rounded-xl border border-pink-200/80 bg-[#FFF0F5] px-4 py-2.5 text-xs">
                  <span className="font-bold text-rose-700">Raw Draft: </span>
                  <span className="text-[#172033]">&ldquo;{activePreview.raw}&rdquo;</span>
                </div>

                <div className="rounded-xl border border-amber-200/80 bg-[#FFF8EB] px-4 py-2.5 text-xs">
                  <span className="font-bold text-amber-800">Tanglish Coach Note: </span>
                  <span className="text-[#5C3D0E]">{activePreview.tanglish}</span>
                </div>

                <div className="rounded-xl border border-emerald-200/80 bg-[#E9F9F4] px-4 py-2.5 text-xs">
                  <span className="font-bold text-[#0EA5A4]">Confident Natural English: </span>
                  <span className="font-medium text-[#172033]">&ldquo;{activePreview.polished}&rdquo;</span>
                </div>
              </div>
            </div>

            {/* Soft Palette Metric Pills */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Grammar Course", val: "20+ Topics", bg: "bg-[#F0EEFF]", text: "text-[#635BFF]" },
                { label: "Speaking Studio", val: "Live Waveform", bg: "bg-[#EEF5FF]", text: "text-[#2563EB]" },
                { label: "Walk-in Prep", val: "9 Role Tracks", bg: "bg-[#E9F9F4]", text: "text-[#0EA5A4]" },
                { label: "Dual Profiles", val: "Vignesh & Santhosh", bg: "bg-[#FFF0F5]", text: "text-[#C0267D]" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#E8EAF2] bg-white px-3.5 py-3 shadow-soft transition duration-150 hover:-translate-y-0.5 hover:shadow-elevated"
                >
                  <span className={`inline-block rounded-lg px-2 py-0.5 text-[10px] font-semibold ${stat.bg} ${stat.text}`}>
                    {stat.label}
                  </span>
                  <p className="mt-1.5 text-sm font-bold text-[#172033]">{stat.val}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Auth & Quick Workspace Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-[#E8EAF2] bg-white p-6 shadow-elevated sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0EEFF] px-3 py-0.5 text-[11px] font-semibold text-[#635BFF]">
                    <Users className="h-3 w-3" />
                    Dual-Learner Workspace
                  </span>
                  <h2 className="mt-2.5 text-xl font-bold text-[#172033]">Enter Your Learning Studio</h2>
                  <p className="mt-0.5 text-xs text-[#64748B]">
                    Separate analytics, speaking history &amp; mistake notebooks.
                  </p>
                </div>
              </div>

              {/* Instant Dual-Profile Entry Card */}
              <div className="mt-5 rounded-2xl border border-[#635BFF]/20 bg-gradient-to-br from-[#F0EEFF] via-[#EEF5FF] to-[#E9F9F4] p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 rounded-full bg-white px-2.5 py-1 shadow-soft">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#635BFF] text-[10px] font-bold text-white">
                      V
                    </span>
                    <span className="font-semibold text-[#172033]">Vignesh (Me)</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-full bg-white px-2.5 py-1 shadow-soft">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0EA5A4] text-[10px] font-bold text-white">
                      S
                    </span>
                    <span className="font-semibold text-[#172033]">Santhosh</span>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleDemo}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#635BFF] via-[#8B5CF6] to-[#0EA5A4] px-4 py-3 text-sm font-semibold text-white shadow-glow transition duration-150 hover:brightness-105 active:scale-[0.99] disabled:opacity-50"
                >
                  <span>Enter Workspace (Vignesh &amp; Santhosh)</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* Clean Segmented Tabs */}
              <div className="mt-5 grid grid-cols-2 rounded-xl bg-[#F7F8FC] p-1 ring-1 ring-[#E8EAF2]">
                <button
                  type="button"
                  onClick={() => {
                    setMode("login");
                    setErr(null);
                  }}
                  className={`rounded-lg py-1.5 text-xs font-semibold transition duration-150 ${
                    mode === "login"
                      ? "bg-white text-[#635BFF] shadow-soft"
                      : "text-[#64748B] hover:text-[#172033]"
                  }`}
                >
                  Sign In with Email
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("register");
                    setErr(null);
                  }}
                  className={`rounded-lg py-1.5 text-xs font-semibold transition duration-150 ${
                    mode === "register"
                      ? "bg-white text-[#635BFF] shadow-soft"
                      : "text-[#64748B] hover:text-[#172033]"
                  }`}
                >
                  Create New Account
                </button>
              </div>

              {err && (
                <div className="mt-4">
                  <ErrorBanner message={err} />
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
                {mode === "register" && (
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#172033]">Full Name</label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#64748B]" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g., Vignesh B"
                        className="w-full rounded-xl border border-[#E8EAF2] bg-[#F7F8FC]/60 py-2 pl-9 pr-3 text-sm text-[#172033] transition focus:border-[#635BFF] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#172033]">Email Address</label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#64748B]" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#E8EAF2] bg-[#F7F8FC]/60 py-2 pl-9 pr-3 text-sm text-[#172033] transition focus:border-[#635BFF] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#172033]">Password</label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#64748B]" />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="w-full rounded-xl border border-[#E8EAF2] bg-[#F7F8FC]/60 py-2 pl-9 pr-3 text-sm text-[#172033] transition focus:border-[#635BFF] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full rounded-xl bg-[#635BFF] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-150 hover:bg-[#5046E5] active:scale-[0.99] disabled:opacity-50"
                >
                  {busy ? "Please wait..." : mode === "login" ? "Sign In" : "Create Dual-Learner Account"}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bento Showcase Cards with Soft Color Combinations */}
        <section id="modules" className="mt-16 grid gap-5 md:grid-cols-3">
          <div className="gradient-border-card rounded-2xl p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0EEFF] text-[#635BFF]">
              <Mic className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-base font-bold text-[#172033]">Speaking Studio &amp; Live Waveform</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
              Practice 30s to 3m topics with real audio waveform capture, private playback, filler-word tracking, and the 5-step DREEC unexpected question coach.
            </p>
          </div>

          <div id="walkin-tracks" className="gradient-border-card rounded-2xl p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E9F9F4] text-[#0EA5A4]">
              <Briefcase className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-base font-bold text-[#172033]">Walk-in Tracks &amp; Real Simulators</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
              Prepare for AR Caller, US Healthcare RCM, Voice &amp; Non-Voice Process, Customer &amp; Tech Support, plus 7 real workplace conversation personas and HR mock rounds.
            </p>
          </div>

          <div className="gradient-border-card rounded-2xl p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF5FF] text-[#2563EB]">
              <BrainCircuit className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-base font-bold text-[#172033]">Mistake Notebook &amp; Adaptive Engine</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
              Pinpoints repeated tense, verb, article, and word-order patterns in Tanglish, builds targeted revision quizzes, and computes 11 measurable real metrics.
            </p>
          </div>
        </section>

        {/* Compact Footer */}
        <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8EAF2] pt-6 text-xs text-[#64748B]">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5 text-[#635BFF]" /> Grammar Academy
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Target className="h-3.5 w-3.5 text-[#0EA5A4]" /> Aptitude &amp; Typing WPM
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MessageCircle className="h-3.5 w-3.5 text-[#8B5CF6]" /> GD &amp; Email Lab
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#0EA5A4]" /> Walk-in Readiness Planner
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-medium text-[#172033]">
            <ShieldCheck className="h-4 w-4 text-[#0EA5A4]" /> JobReady Pro • Vignesh &amp; Santhosh Isolated Profiles
          </span>
        </footer>
      </main>
    </div>
  );
};
