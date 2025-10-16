'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Mood = 'happy' | 'calm' | 'energetic' | 'moody' | 'dark';

const MOOD_HINT = 'Type your mood (e.g., "happy", "moody") or drop an emoji like 😀 😌 ⚡ 🎭 🌑';

const moodFromText = (text: string): Mood => {
  const t = text.toLowerCase();
  if (/😀|🙂|😄|happy|joy|glad|sunny/.test(t)) return 'happy';
  if (/😌|calm|relax|chill|peace|serene/.test(t)) return 'calm';
  if (/⚡|🔥|fast|hype|energy|energetic|pump/.test(t)) return 'energetic';
  if (/🎭|moody|melanch|reflect|blue|lofi|rain/.test(t)) return 'moody';
  if (/🌑|dark|storm|brood|heavy|metal/.test(t)) return 'dark';
  // fallback: pick by sentiment-ish heuristics
  return 'calm';
};

function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initial;
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);
  return [value, setValue] as const;
}

type SynthOpts = {
  mood: Mood;
  bpm: number;
};

function useSynth() {
  const ctxRef = useRef<AudioContext | null>(null);
  const seqTimer = useRef<number | null>(null);
  const isPlaying = useRef(false);

  const init = useCallback(async () => {
    if (!ctxRef.current) {
      const Ctx = window.AudioContext || (window as any).webkitAudioContext;
      ctxRef.current = new Ctx();
    }
    if (ctxRef.current.state === 'suspended') await ctxRef.current.resume();
  }, []);

  const stop = useCallback(() => {
    if (seqTimer.current) {
      window.clearInterval(seqTimer.current);
      seqTimer.current = null;
    }
    isPlaying.current = false;
  }, []);

  const play = useCallback(async (opts: SynthOpts) => {
    await init();
    const ctx = ctxRef.current!;
    stop();
    isPlaying.current = true;

    // Scales per mood
    const scales: Record<Mood, number[]> = {
      happy: [0, 2, 4, 7, 9, 11, 12],
      calm: [0, 2, 3, 7, 9, 10, 12],
      energetic: [0, 3, 5, 7, 10, 12],
      moody: [0, 1, 3, 5, 7, 8, 10, 12],
      dark: [0, 1, 4, 6, 7, 8, 11, 12],
    };

    const base = 220; // A3
    const scale = scales[opts.mood];
    let step = 0;
    const beatMs = (60_000 / opts.bpm) * 0.5; // eighths

    const scheduleNote = (time: number) => {
      const idx = (step + (opts.mood === 'energetic' ? Math.floor(Math.random() * 2) : 0)) % scale.length;
      const semitone = scale[idx];
      const freq = base * Math.pow(2, semitone / 12);

      // Simple subtractive-ish voice: osc -> filter -> gain
      const osc = ctx.createOscillator();
      const filt = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = opts.mood === 'dark' ? 'sawtooth' : opts.mood === 'energetic' ? 'square' : 'sine';
      filt.type = 'lowpass';
      filt.frequency.value = opts.mood === 'happy' ? 2000 : opts.mood === 'dark' ? 800 : 1200;
      gain.gain.value = 0.0;

      osc.frequency.setValueAtTime(freq, time);
      gain.gain.linearRampToValueAtTime(0.18, time + 0.005);
      const release = opts.mood === 'calm' ? 0.4 : 0.22;
      gain.gain.exponentialRampToValueAtTime(0.0001, time + release);

      osc.connect(filt).connect(gain).connect(ctx.destination);
      osc.start(time);
      osc.stop(time + release + 0.02);
    };

    // Light kick on downbeats for energy
    const scheduleKick = (time: number) => {
      if (opts.mood === 'calm') return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(120, time);
      osc.frequency.exponentialRampToValueAtTime(40, time + 0.1);
      gain.gain.setValueAtTime(0.6, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.2);
      osc.connect(gain).connect(ctx.destination);
      osc.start(time);
      osc.stop(time + 0.21);
    };

    const loop = () => {
      const now = ctx.currentTime;
      scheduleNote(now);
      if (step % 4 === 0) scheduleKick(now);
      step++;
    };

    loop();
    seqTimer.current = window.setInterval(loop, beatMs);
  }, [init, stop]);

  return { play, stop, init, isPlaying };
}

export default function Page() {
  const [input, setInput] = useLocalStorage<string>('vibe-input', '😀');
  const [bpm, setBpm] = useLocalStorage<number>('vibe-bpm', 96);
  const [mood, setMood] = useLocalStorage<Mood>('vibe-mood', 'calm');
  const [status, setStatus] = useState<'idle' | 'playing'>('idle');
  const { play, stop, init } = useSynth();

  const resolvedMood = useMemo(() => moodFromText(input || mood), [input, mood]);

  useEffect(() => {
    // warm AudioContext after first interaction
    const onFirst = () => {
      init();
      window.removeEventListener('pointerdown', onFirst);
    };
    window.addEventListener('pointerdown', onFirst, { once: true });
    return () => window.removeEventListener('pointerdown', onFirst);
  }, [init]);

  const start = useCallback(async () => {
    await play({ mood: resolvedMood, bpm });
    setMood(resolvedMood);
    setStatus('playing');
  }, [bpm, play, resolvedMood, setMood]);

  const stopAll = useCallback(() => {
    stop();
    setStatus('idle');
  }, [stop]);

  const palette: Record<Mood, string> = {
    happy: 'from-yellow-400/30 to-pink-500/20',
    calm: 'from-sky-400/25 to-indigo-500/20',
    energetic: 'from-emerald-400/25 to-lime-500/20',
    moody: 'from-violet-400/25 to-fuchsia-500/20',
    dark: 'from-gray-700/40 to-gray-900/20',
  };

  const haloColor: Record<Mood, string> = {
    happy: '#F59E0B',
    calm: '#60A5FA',
    energetic: '#34D399',
    moody: '#A78BFA',
    dark: '#111827',
  };

  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-5xl mx-auto">
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-6 md:p-8 shadow-xl"
          >
            <div className="flex items-center justify-between gap-4">
              <h1 className="text-2xl md:text-3xl font-semibold">Vibecoding — Mood Music Generator</h1>
              <span className="text-xs opacity-70">local-only • WebAudio • no login</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <label className="col-span-2 flex flex-col gap-2">
                <span className="text-sm opacity-80">Mood or Emoji</span>
                <input
                  className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-white/20"
                  placeholder={MOOD_HINT}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
                <div className="text-xs opacity-70">Detected: <strong className="uppercase">{resolvedMood}</strong></div>
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-sm opacity-80">Tempo: {bpm} BPM</span>
                <input
                  type="range"
                  min={60}
                  max={160}
                  value={bpm}
                  onChange={(e) => setBpm(parseInt(e.target.value))}
                />
              </label>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={start}
                className="px-5 py-2 rounded-lg bg-emerald-500/80 hover:bg-emerald-500 transition text-black font-medium"
                disabled={status === 'playing'}
              >
                Play
              </button>
              <button
                onClick={stopAll}
                className="px-5 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition font-medium"
                disabled={status !== 'playing'}
              >
                Stop
              </button>
            </div>

            <p className="mt-4 text-sm opacity-80">
              Generates procedural notes and a subtle kick per downbeat based on your vibe. Your last mood and tempo are saved locally.
            </p>
          </motion.div>

          <AnimatePresence>
            <motion.div
              key={resolvedMood}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.9 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
              className={`pointer-events-none absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-br ${palette[resolvedMood]} blur-2xl`}
            />
          </AnimatePresence>
        </div>

        <div className="mt-8 grid sm:grid-cols-2 gap-6">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className="glass rounded-xl p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm opacity-80">Vibe Orb #{i + 1}</span>
                <span className="text-xs opacity-60">reactive</span>
              </div>
              <motion.div
                animate={{
                  boxShadow: [
                    `0 0 0px ${haloColor[resolvedMood]}`,
                    `0 0 24px ${haloColor[resolvedMood]}`,
                    `0 0 0px ${haloColor[resolvedMood]}`,
                  ],
                  borderRadius: ['24px', '32px', '24px'],
                }}
                transition={{ duration: 2 + (i % 3), repeat: Infinity }}
                className="mt-3 h-28 bg-white/5 border border-white/10"
              />
            </motion.div>
          ))}
        </div>

        <footer className="mt-10 text-center opacity-70 text-sm">
          Built for Assignment B • Deployed on Vercel • No external APIs required
        </footer>
      </div>
    </main>
  );
}
