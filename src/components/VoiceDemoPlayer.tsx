import { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { VOICE_DEMOS, type VoiceDemo } from '../data/kairoData';

function formatSeconds(sec: number) {
  const s = Math.max(0, Math.floor(sec));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function VoiceDemoPlayer() {
  const [selectedId, setSelectedId] = useState<string>(VOICE_DEMOS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const lastSpokenIdxRef = useRef<number>(-1);

  const activeDemo: VoiceDemo = useMemo(
    () => VOICE_DEMOS.find((d) => d.id === selectedId) ?? VOICE_DEMOS[0],
    [selectedId],
  );

  const activeLineIndex = useMemo(() => {
    let idx = 0;
    for (let i = 0; i < activeDemo.transcript.length; i++) {
      if (elapsed >= activeDemo.transcript[i].startSec) {
        idx = i;
      }
    }
    return idx;
  }, [activeDemo, elapsed]);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const playConnectionChime = () => {
    if (isMuted || typeof window === 'undefined') return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const now = ctx.currentTime;
      const freqs = [440, 554.37];
      freqs.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.14);
        gain.gain.setValueAtTime(0.001, now + i * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.05, now + i * 0.14 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.14 + 0.12);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.14);
        osc.stop(now + i * 0.14 + 0.13);
      });
    } catch {
      // AudioContext unavailable in restricted environments; visual playback continues smoothly.
    }
  };

  const speakLine = (lineIdx: number) => {
    if (isMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const line = activeDemo.transcript[lineIdx];
    if (!line) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(line.text);
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => v.lang.toLowerCase().includes('en-nz')) ||
      voices.find((v) => v.lang.toLowerCase().includes('en-au')) ||
      voices.find((v) => v.lang.toLowerCase().includes('en-gb')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('en'));
    if (preferred) {
      utterance.voice = preferred;
    }
    utterance.pitch = line.speaker === 'Agent' ? activeDemo.voicePitch : 0.92;
    utterance.rate = activeDemo.voiceRate;
    utterance.volume = 0.85;
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 0.25;
        if (next >= activeDemo.durationSeconds) {
          setIsPlaying(false);
          stopSpeech();
          return activeDemo.durationSeconds;
        }
        return next;
      });
    }, 250);
    return () => window.clearInterval(interval);
  }, [isPlaying, activeDemo.durationSeconds]);

  useEffect(() => {
    if (!isPlaying) return;
    if (activeLineIndex !== lastSpokenIdxRef.current) {
      lastSpokenIdxRef.current = activeLineIndex;
      speakLine(activeLineIndex);
    }
  }, [isPlaying, activeLineIndex]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  const handleSelectDemo = (demoId: string, autoPlay = false) => {
    stopSpeech();
    lastSpokenIdxRef.current = -1;
    if (demoId === selectedId && autoPlay) {
      if (isPlaying) {
        setIsPlaying(false);
      } else {
        if (elapsed >= activeDemo.durationSeconds) {
          setElapsed(0);
        }
        playConnectionChime();
        setIsPlaying(true);
      }
      return;
    }
    setSelectedId(demoId);
    setElapsed(0);
    if (autoPlay) {
      playConnectionChime();
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      stopSpeech();
    } else {
      if (elapsed >= activeDemo.durationSeconds) {
        setElapsed(0);
        lastSpokenIdxRef.current = -1;
      }
      playConnectionChime();
      setIsPlaying(true);
    }
  };

  const handleReset = () => {
    stopSpeech();
    lastSpokenIdxRef.current = -1;
    setElapsed(0);
    setIsPlaying(false);
  };

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    if (next) {
      stopSpeech();
    }
  };

  const progressPct = Math.min(100, (elapsed / activeDemo.durationSeconds) * 100);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
        {VOICE_DEMOS.map((demo) => {
          const isSelected = demo.id === activeDemo.id;
          const isThisPlaying = isSelected && isPlaying;
          return (
            <div
              key={demo.id}
              onClick={() => handleSelectDemo(demo.id, true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleSelectDemo(demo.id, true);
                }
              }}
              aria-pressed={isSelected}
              className={`group cursor-pointer rounded-lg border p-5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38B296] ${
                isSelected
                  ? 'border-[#38B296]/70 bg-[#191D21]'
                  : 'border-white/10 bg-[#14171A] hover:border-white/25 hover:bg-[#181C20]'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-xs font-medium tracking-wider uppercase text-[#8A949E]">
                    {demo.sector}
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                    {demo.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A3ABB4]">
                    {demo.description}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isThisPlaying
                      ? 'bg-[#38B296] text-[#0C0E10]'
                      : isSelected
                        ? 'bg-white text-[#111315]'
                        : 'bg-white/10 text-white group-hover:bg-white/20'
                  }`}
                >
                  {isThisPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pause {demo.agentName}</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{demo.buttonLabel}</span>
                    </>
                  )}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="lg:col-span-7 flex flex-col justify-between rounded-lg border border-white/12 bg-[#14171A] p-6 sm:p-8">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#8A949E]">
                <span>{activeDemo.sector}</span>
                <span aria-hidden="true">·</span>
                <span>Voice Agent: {activeDemo.agentName}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {formatSeconds(elapsed)} / {formatSeconds(activeDemo.durationSeconds)}
                </span>
              </div>
              <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                {activeDemo.agentName} — {activeDemo.title}
              </h3>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? 'Unmute audio synthesis' : 'Mute audio synthesis'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38B296]"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Restart call sample"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38B296]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-2 rounded-md bg-[#0D6E5B] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#0F806A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38B296]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-4 w-4" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" aria-hidden="true" />
                    <span>{elapsed > 0 && elapsed < activeDemo.durationSeconds ? 'Resume' : `Play ${activeDemo.agentName}`}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="demo-scrubber" className="sr-only">
              Call playback position
            </label>
            <input
              id="demo-scrubber"
              type="range"
              min={0}
              max={activeDemo.durationSeconds}
              step={0.5}
              value={elapsed}
              onChange={(e) => {
                const nextSec = Number(e.target.value);
                lastSpokenIdxRef.current = -1;
                setElapsed(nextSec);
              }}
              className="w-full accent-[#38B296] cursor-pointer"
            />
            <div className="mt-1 flex items-center justify-between text-xs text-[#8A949E] font-mono tabular-nums">
              <span>{isPlaying ? 'Playing call sample' : 'Select a point or press Play'}</span>
              <span>{Math.round(progressPct)}%</span>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {activeDemo.transcript.map((line, index) => {
              const isCurrent = isPlaying
                ? index === activeLineIndex
                : elapsed > 0 && index === activeLineIndex;
              const isPast = elapsed >= line.startSec;
              return (
                <button
                  key={`${activeDemo.id}-${line.time}`}
                  type="button"
                  onClick={() => {
                    lastSpokenIdxRef.current = -1;
                    setElapsed(line.startSec);
                    if (!isPlaying) {
                      playConnectionChime();
                      setIsPlaying(true);
                    }
                  }}
                  className={`w-full text-left rounded-md border p-3.5 transition-colors duration-150 ${
                    isCurrent
                      ? 'border-[#38B296]/70 bg-[#1B2422]'
                      : isPast
                        ? 'border-white/12 bg-white/[0.03]'
                        : 'border-white/5 bg-transparent opacity-75 hover:opacity-100 hover:border-white/15'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`font-semibold ${
                        line.speaker === 'Agent' ? 'text-[#5FD4B8]' : 'text-[#D0D5DD]'
                      }`}
                    >
                      {line.name} · {line.speaker === 'Agent' ? 'KAIRO AI' : 'Caller'}
                    </span>
                    <span className="font-mono tabular-nums text-[#8A949E]">{line.time}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#E4E7EC]">{line.text}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-[#A3ABB4] max-w-md">
            Every demo was developed by KAIRO and tailored to reflect the unique brand, tone and customer experience of the business it represents.
          </p>
          <a
            href="#consult"
            className="inline-flex items-center justify-center rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#111315] whitespace-nowrap shrink-0 transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Book a Consult
          </a>
        </div>
      </div>
    </div>
  );
}
