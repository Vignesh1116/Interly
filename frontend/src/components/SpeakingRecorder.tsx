import React, { useEffect, useRef, useState } from "react";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Mic,
  Radio,
  RotateCcw,
  Send,
  Square,
  Timer,
} from "lucide-react";
import { apiFetch } from "../lib/api";
import { SpeakingEvaluation } from "../types";
import { ErrorBanner, ProgressBar, SpeakAloudButton } from "./CommonUI";

interface SpeakingRecorderProps {
  mode: string;
  topicId?: string;
  topicTitle: string;
  prompt: string;
  defaultTargetSec?: number;
  allowDurationSelect?: boolean;
  enablePrepTimer?: boolean;
  frameworkMode?: boolean;
  expectedKeywords?: string[];
  blindModePrompt?: string;
  onEvaluated?: (evaluation: SpeakingEvaluation, rawText: string) => void;
  submitLabel?: string;
  customSubmitHandler?: (payload: {
    text: string;
    durationSec: number;
    pauseCount: number | null;
    hasAudio: boolean;
  }) => Promise<void>;
}

export const SpeakingRecorder: React.FC<SpeakingRecorderProps> = ({
  mode,
  topicId = "",
  topicTitle,
  prompt,
  defaultTargetSec = 60,
  allowDurationSelect = false,
  enablePrepTimer = false,
  frameworkMode = false,
  expectedKeywords = [],
  onEvaluated,
  submitLabel = "Analyze & Save Response",
  customSubmitHandler,
}) => {
  const [targetSec, setTargetSec] = useState(defaultTargetSec);
  const [prepRemaining, setPrepRemaining] = useState<number | null>(null);
  const [recording, setRecording] = useState(false);
  const [hasLiveAudioWaveform, setHasLiveAudioWaveform] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [textResponse, setTextResponse] = useState("");
  const [interimText, setInterimText] = useState("");
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBase64, setAudioBase64] = useState<string | null>(null);
  const [audioMime, setAudioMime] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [evaluation, setEvaluation] = useState<SpeakingEvaluation | null>(null);
  const [pauseCount, setPauseCount] = useState<number | null>(null);
  const [blindRetry, setBlindRetry] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recognitionRef = useRef<any>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const prepTimerRef = useRef<number | null>(null);
  const lastSpeechAtRef = useRef<number | null>(null);
  const measuredPausesRef = useRef<number>(0);

  // Genuine Web Audio API waveform refs
  const waveformCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef<number | null>(null);

  const supportsMediaRecorder =
    typeof window !== "undefined" && "MediaRecorder" in window && !!navigator.mediaDevices?.getUserMedia;
  const SpeechRecognitionCtor =
    typeof window !== "undefined"
      ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      : null;
  const supportsSpeechRec = Boolean(SpeechRecognitionCtor);

  useEffect(() => {
    setTargetSec(defaultTargetSec);
  }, [defaultTargetSec]);

  const stopWaveformLoop = () => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (audioCtxRef.current) {
      try {
        audioCtxRef.current.close();
      } catch {
        // ignore
      }
      audioCtxRef.current = null;
    }
    analyserRef.current = null;
    setHasLiveAudioWaveform(false);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (prepTimerRef.current) window.clearInterval(prepTimerRef.current);
      stopWaveformLoop();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  useEffect(() => {
    if (!hasLiveAudioWaveform || !analyserRef.current || !waveformCanvasRef.current) return;
    const canvas = waveformCanvasRef.current;
    const ctx = canvas.getContext("2d");
    const analyser = analyserRef.current;
    if (!ctx) return;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      rafRef.current = window.requestAnimationFrame(draw);
      analyser.getByteFrequencyData(dataArray);
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      const barCount = 44;
      const step = Math.max(1, Math.floor(bufferLength / barCount));
      const gap = 4;
      const barWidth = Math.max(3, (width - gap * (barCount - 1)) / barCount);

      const grad = ctx.createLinearGradient(0, 0, width, 0);
      grad.addColorStop(0, "#635BFF");
      grad.addColorStop(0.55, "#8B5CF6");
      grad.addColorStop(1, "#0EA5A4");
      ctx.fillStyle = grad;

      for (let i = 0; i < barCount; i++) {
        const v = dataArray[i * step] / 255;
        const barHeight = Math.max(4, v * (height - 6));
        const x = i * (barWidth + gap);
        const y = (height - barHeight) / 2;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, 3);
        ctx.fill();
      }
    };

    draw();
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [hasLiveAudioWaveform]);

  const stopRecording = () => {
    setRecording(false);
    setInterimText("");
    stopWaveformLoop();
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
    }
    if (supportsSpeechRec && lastSpeechAtRef.current !== null) {
      setPauseCount(measuredPausesRef.current);
    }
  };

  const beginCapture = async () => {
    setError(null);
    setEvaluation(null);
    setAudioUrl(null);
    setAudioBase64(null);
    setElapsedSec(0);
    measuredPausesRef.current = 0;
    lastSpeechAtRef.current = null;
    setPauseCount(supportsSpeechRec ? 0 : null);

    try {
      if (supportsMediaRecorder) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

        // Connect genuine Web Audio API analyser to the live microphone stream
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          try {
            const audioCtx = new AudioCtx();
            const source = audioCtx.createMediaStreamSource(stream);
            const analyser = audioCtx.createAnalyser();
            analyser.fftSize = 128;
            source.connect(analyser);
            audioCtxRef.current = audioCtx;
            analyserRef.current = analyser;
            setHasLiveAudioWaveform(true);
          } catch {
            setHasLiveAudioWaveform(false);
          }
        }

        const mimeType = MediaRecorder.isTypeSupported("audio/webm") ? "audio/webm" : "audio/ogg";
        const recorder = new MediaRecorder(stream);
        chunksRef.current = [];
        recorder.ondataavailable = (e) => {
          if (e.data.size > 0) chunksRef.current.push(e.data);
        };
        recorder.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          const blob = new Blob(chunksRef.current, { type: mimeType });
          const url = URL.createObjectURL(blob);
          setAudioUrl(url);
          setAudioMime(mimeType);
          const reader = new FileReader();
          reader.onloadend = () => {
            if (typeof reader.result === "string") {
              setAudioBase64(reader.result);
            }
          };
          reader.readAsDataURL(blob);
        };
        recorder.start();
        mediaRecorderRef.current = recorder;
      }

      if (supportsSpeechRec) {
        const rec = new SpeechRecognitionCtor();
        rec.lang = "en-IN";
        rec.continuous = true;
        rec.interimResults = true;
        lastSpeechAtRef.current = Date.now();
        rec.onresult = (event: any) => {
          const now = Date.now();
          if (lastSpeechAtRef.current && now - lastSpeechAtRef.current > 2600) {
            measuredPausesRef.current += 1;
            setPauseCount(measuredPausesRef.current);
          }
          lastSpeechAtRef.current = now;

          let finalChunk = "";
          let interimChunk = "";
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcriptPiece = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              finalChunk += transcriptPiece + " ";
            } else {
              interimChunk += transcriptPiece;
            }
          }
          if (finalChunk) {
            setTextResponse((prev) => (prev ? `${prev.trim()} ${finalChunk.trim()}` : finalChunk.trim()));
          }
          setInterimText(interimChunk);
        };
        rec.onerror = () => {};
        rec.start();
        recognitionRef.current = rec;
      }

      setRecording(true);
      timerRef.current = window.setInterval(() => {
        setElapsedSec((prev) => prev + 1);
      }, 1000);
    } catch (err: any) {
      stopWaveformLoop();
      setError(
        err?.message?.includes("Permission") || err?.name === "NotAllowedError"
          ? "Microphone permission was denied. You can still type your response below and analyze it."
          : "Could not access microphone. You can type your response directly below."
      );
    }
  };

  const handleStartWithOptionalPrep = () => {
    if (enablePrepTimer) {
      setPrepRemaining(10);
      if (prepTimerRef.current) window.clearInterval(prepTimerRef.current);
      prepTimerRef.current = window.setInterval(() => {
        setPrepRemaining((prev) => {
          if (prev === null || prev <= 1) {
            if (prepTimerRef.current) window.clearInterval(prepTimerRef.current);
            setPrepRemaining(null);
            beginCapture();
            return null;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      beginCapture();
    }
  };

  const handleSubmit = async () => {
    const cleanText = `${textResponse} ${interimText}`.trim();
    if (!cleanText && !audioBase64) {
      setError("Please record your voice or write your response before submitting.");
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      if (customSubmitHandler) {
        await customSubmitHandler({
          text: cleanText,
          durationSec: elapsedSec,
          pauseCount,
          hasAudio: Boolean(audioBase64),
        });
        setTextResponse("");
        setInterimText("");
        setElapsedSec(0);
        setAudioUrl(null);
        setAudioBase64(null);
        return;
      }

      const res = await apiFetch<{ evaluation: SpeakingEvaluation }>("/api/speaking/evaluate-and-save", {
        method: "POST",
        body: JSON.stringify({
          mode,
          topic_id: topicId,
          topic_title: topicTitle,
          prompt,
          framework_used: frameworkMode ? "IMREC" : "",
          framework_mode: frameworkMode,
          duration_sec: elapsedSec,
          target_duration_sec: targetSec,
          transcript: cleanText,
          written_response: cleanText,
          pause_count: pauseCount,
          expected_keywords: expectedKeywords,
          audio_base64: audioBase64,
          audio_mime_type: audioMime,
        }),
      });
      setEvaluation(res.evaluation);
      onEvaluated?.(res.evaluation, cleanText);
    } catch (err: any) {
      setError(err.message || "Failed to evaluate response");
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetForRetry = () => {
    setBlindRetry(true);
    setEvaluation(null);
    setTextResponse("");
    setInterimText("");
    setElapsedSec(0);
    setAudioUrl(null);
    setAudioBase64(null);
  };

  return (
    <div className="space-y-4 rounded-2xl border border-[#E8EAF2] bg-white p-4 shadow-soft sm:p-6">
      {/* Studio Recording Control Panel */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#E8EAF2] bg-[#F7F8FC] p-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {/* Clear Microphone State Pill */}
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
              recording
                ? "bg-[#FFF0F5] text-rose-700 ring-1 ring-rose-300"
                : prepRemaining !== null
                ? "bg-amber-50 text-amber-800 ring-1 ring-amber-300"
                : "bg-white text-[#172033] ring-1 ring-[#E8EAF2]"
            }`}
          >
            <Radio className={`h-3.5 w-3.5 ${recording ? "animate-pulse text-rose-600" : "text-[#0EA5A4]"}`} />
            {recording ? "Recording Live" : prepRemaining !== null ? `Prep ${prepRemaining}s` : "Microphone Ready"}
          </span>

          {allowDurationSelect && (
            <div className="inline-flex rounded-xl border border-[#E8EAF2] bg-white p-0.5 text-xs font-medium">
              {[
                [30, "30s"],
                [60, "1m"],
                [120, "2m"],
                [180, "3m"],
                [600, "Open"],
              ].map(([sec, lbl]) => (
                <button
                  key={sec}
                  type="button"
                  disabled={recording}
                  onClick={() => setTargetSec(sec as number)}
                  className={`rounded-lg px-2.5 py-1 transition duration-150 ${
                    targetSec === sec
                      ? "bg-[#635BFF] text-white shadow-sm"
                      : "text-[#64748B] hover:text-[#172033]"
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          )}

          <span className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-1 text-xs font-semibold text-[#172033] ring-1 ring-[#E8EAF2]">
            <Clock className="h-3.5 w-3.5 text-[#635BFF]" />
            {elapsedSec}s / {targetSec >= 600 ? "Open" : `${targetSec}s`}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {prepRemaining !== null ? (
            <button
              type="button"
              onClick={() => {
                if (prepTimerRef.current) window.clearInterval(prepTimerRef.current);
                setPrepRemaining(null);
                beginCapture();
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-amber-600 active:scale-[0.98]"
            >
              <Timer className="h-4 w-4 animate-pulse" />
              Prep: {prepRemaining}s (Start Now)
            </button>
          ) : !recording ? (
            <button
              type="button"
              onClick={handleStartWithOptionalPrep}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#635BFF] to-[#8B5CF6] px-4 py-2.5 text-xs font-semibold text-white shadow-glow transition duration-150 hover:brightness-105 active:scale-[0.98]"
            >
              <Mic className="h-4 w-4" />
              {enablePrepTimer ? "10s Prep + Record" : "Start Microphone"}
            </button>
          ) : (
            <button
              type="button"
              onClick={stopRecording}
              className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-rose-700 active:scale-[0.98]"
            >
              <Square className="h-3.5 w-3.5 fill-current" />
              Stop Recording ({elapsedSec}s)
            </button>
          )}
        </div>
      </div>

      {/* Live Web Audio Waveform Panel (Only renders bars when genuine mic stream is connected) */}
      {recording && hasLiveAudioWaveform ? (
        <div className="rounded-xl border border-[#635BFF]/25 bg-[#F0EEFF]/60 p-3">
          <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[#635BFF]">
            <span className="inline-flex items-center gap-1.5">
              <Activity className="h-3.5 w-3.5" />
              Live Microphone Waveform
            </span>
            <span>Genuine Web Audio Stream</span>
          </div>
          <canvas ref={waveformCanvasRef} width={600} height={54} className="h-14 w-full rounded-lg bg-white/80 px-2" />
        </div>
      ) : (
        <div className="flex items-center justify-between rounded-xl border border-dashed border-[#E8EAF2] bg-[#F7F8FC]/60 px-3.5 py-2 text-[11px] text-[#64748B]">
          <span className="inline-flex items-center gap-1.5">
            <Activity className="h-3.5 w-3.5 text-[#8B5CF6]" />
            {supportsMediaRecorder
              ? "Live audio waveform appears here when your microphone is actively recording."
              : "Microphone recording unavailable in this browser — type your response below."}
          </span>
          <span className="font-medium text-[#172033]">
            {supportsSpeechRec ? "Speech-to-text Ready" : "Text Input Ready"}
          </span>
        </div>
      )}

      {/* Animated Recording Progress */}
      <ProgressBar
        value={elapsedSec}
        max={Math.max(1, targetSec)}
        colorClass={elapsedSec >= targetSec ? "bg-[#0EA5A4]" : "bg-gradient-to-r from-[#635BFF] to-[#8B5CF6]"}
      />

      {!supportsSpeechRec && (
        <div className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFF8EB] px-3 py-1.5 text-xs text-amber-800 ring-1 ring-amber-200">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
          Live browser speech-to-text is unavailable here — audio capture and typed responses work normally.
        </div>
      )}

      {blindRetry && (
        <div className="rounded-xl border border-[#635BFF]/25 bg-[#F0EEFF] px-3.5 py-2.5 text-xs font-medium text-[#352E99]">
          Blind Retry Active: Speak or write your improved response from memory without reading samples.
        </div>
      )}

      {/* Transcript / Written Response Editor */}
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label className="text-xs font-semibold text-[#172033]">Spoken Transcript / Written Response</label>
          <span className="rounded-full bg-[#EEF5FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#2563EB]">
            {textResponse ? `${textResponse.trim().split(/\s+/).filter(Boolean).length} words` : "Ready"}
          </span>
        </div>
        <textarea
          rows={4}
          value={interimText ? `${textResponse} ${interimText}`.trim() : textResponse}
          onChange={(e) => {
            setInterimText("");
            setTextResponse(e.target.value);
          }}
          placeholder="Click 'Start Microphone' to speak aloud (live transcription runs in Chrome/Edge), or type your response naturally..."
          className="w-full rounded-xl border border-[#E8EAF2] bg-[#F7F8FC]/60 px-3.5 py-2.5 text-sm text-[#172033] placeholder:text-[#64748B]/70 transition focus:border-[#635BFF] focus:bg-white focus:outline-none"
        />
      </div>

      {audioUrl && (
        <div className="flex flex-col gap-2 rounded-xl border border-[#E8EAF2] bg-[#EEF5FF]/60 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs font-semibold text-[#172033]">Recorded Audio Playback (Private)</span>
          <audio controls src={audioUrl} className="h-8 w-full sm:w-72" />
        </div>
      )}

      {error && <ErrorBanner message={error} />}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={handleResetForRetry}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8EAF2] bg-white px-3.5 py-2 text-xs font-semibold text-[#64748B] transition hover:border-[#635BFF]/30 hover:bg-[#F7F8FC] hover:text-[#172033]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Retry Without Reading
        </button>

        <button
          type="button"
          disabled={submitting}
          onClick={handleSubmit}
          className="inline-flex items-center gap-2 rounded-xl bg-[#635BFF] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition duration-150 hover:bg-[#5046E5] active:scale-[0.98] disabled:opacity-50"
        >
          <Send className="h-3.5 w-3.5" />
          {submitting ? "Analyzing..." : submitLabel}
        </button>
      </div>

      {/* Feedback Panel */}
      {evaluation && (
        <div className="mt-4 space-y-4 rounded-2xl border border-[#E8EAF2] bg-[#F7F8FC] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8EAF2] pb-3">
            <div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#0EA5A4]" />
                <span className="text-sm font-bold text-[#172033]">
                  Response Feedback — Overall {evaluation.scores.overall}/100
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#64748B]">{evaluation.evaluation_note}</p>
            </div>
            <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#635BFF] ring-1 ring-[#E8EAF2]">
              {evaluation.evaluation_source === "ai_llm" ? "AI Coaching + Metrics" : "Rule-Based Analysis"}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {[
              ["Words", evaluation.measured_metrics.word_count],
              ["Pace (WPM)", evaluation.measured_metrics.wpm !== null ? evaluation.measured_metrics.wpm : "N/A"],
              ["Filler Words", evaluation.measured_metrics.filler_words_count],
              ["Long Pauses", evaluation.measured_metrics.pause_count !== null ? evaluation.measured_metrics.pause_count : "Text only"],
              ["Vocab Variety", `${evaluation.vocabulary_variety_pct}%`],
            ].map(([lbl, val]) => (
              <div key={String(lbl)} className="rounded-xl border border-[#E8EAF2] bg-white p-2.5">
                <p className="text-[11px] text-[#64748B]">{lbl}</p>
                <p className="text-base font-bold text-[#172033]">{val}</p>
              </div>
            ))}
          </div>

          {(evaluation.measured_metrics.explanation_completeness_pct !== undefined ||
            (evaluation.measured_metrics.repeated_words && Object.keys(evaluation.measured_metrics.repeated_words).length > 0)) && (
            <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[#E8EAF2] bg-white px-3.5 py-2.5 text-xs">
              {evaluation.measured_metrics.explanation_completeness_pct !== undefined && (
                <span className="text-[#172033]">
                  <strong>Explanation Completeness:</strong> {evaluation.measured_metrics.explanation_completeness_pct}%
                </span>
              )}
              {evaluation.measured_metrics.repeated_words && Object.keys(evaluation.measured_metrics.repeated_words).length > 0 && (
                <span className="text-amber-700">
                  <strong>Repeated Words:</strong>{" "}
                  {Object.entries(evaluation.measured_metrics.repeated_words)
                    .slice(0, 4)
                    .map(([w, c]) => `${w} (${c}x)`)
                    .join(", ")}
                </span>
              )}
            </div>
          )}

          {/* Animated Rubric Bars */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {(
              [
                ["Grammar", evaluation.scores.grammar],
                ["Sentences", evaluation.scores.sentence_formation],
                ["Vocabulary", evaluation.scores.vocabulary],
                ["Clarity", evaluation.scores.clarity],
                ["Structure", evaluation.scores.structure],
              ] as const
            ).map(([label, val]) => (
              <div key={label} className="rounded-xl border border-[#E8EAF2] bg-white p-2.5">
                <div className="mb-1.5 flex justify-between text-xs font-medium text-[#64748B]">
                  <span>{label}</span>
                  <span className="font-bold text-[#172033]">{val}</span>
                </div>
                <ProgressBar value={val} />
              </div>
            ))}
          </div>

          {frameworkMode && evaluation.framework_coverage && (
            <div className="rounded-xl border border-[#E8EAF2] bg-white p-3.5">
              <p className="text-xs font-semibold text-[#172033]">
                5-Step Framework Coverage ({evaluation.framework_coverage.covered_count}/5)
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {Object.entries(evaluation.framework_coverage.parts).map(([part, ok]) => (
                  <span
                    key={part}
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                      ok
                        ? "bg-[#E9F9F4] text-[#0EA5A4] ring-1 ring-[#0EA5A4]/25"
                        : "bg-[#F7F8FC] text-[#64748B] ring-1 ring-[#E8EAF2]"
                    }`}
                  >
                    {ok ? "✓ " : "○ "}
                    {part.replace("_", " ")}
                  </span>
                ))}
              </div>
            </div>
          )}

          {evaluation.grammar_issues.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-rose-700">
                Detected Corrections (Added to Mistake Notebook)
              </p>
              {evaluation.grammar_issues.map((issue, idx) => (
                <div key={idx} className="rounded-xl border border-rose-200 bg-white p-3 text-xs">
                  <p className="font-semibold text-[#172033]">
                    {issue.title} <span className="font-normal text-rose-600">("{issue.matched_text}")</span>
                  </p>
                  <p className="mt-1 text-[#64748B]">{issue.explanation}</p>
                  <p className="mt-1 font-medium text-amber-800">Tanglish: {issue.tanglish_tip}</p>
                </div>
              ))}
            </div>
          )}

          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-[#E8EAF2] bg-white p-3.5">
              <p className="text-xs font-semibold text-[#172033]">Actionable Next Steps</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[#64748B]">
                {evaluation.suggestions.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
            {evaluation.tanglish_tips.length > 0 && (
              <div className="rounded-xl border border-amber-200 bg-[#FFF8EB] p-3.5">
                <p className="text-xs font-semibold text-amber-900">Tanglish Coach Tips</p>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[#5C3D0E]">
                  {evaluation.tanglish_tips.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {evaluation.improved_version && (
            <div className="rounded-xl border border-[#635BFF]/25 bg-[#F0EEFF]/70 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#635BFF]">Polished Natural Version</p>
                <SpeakAloudButton text={evaluation.improved_version} label="Hear Natural Version" />
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#172033]">{evaluation.improved_version}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
