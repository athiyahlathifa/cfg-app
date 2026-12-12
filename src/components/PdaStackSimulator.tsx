import React, { useState, useMemo, useEffect } from 'react';
import {
  Cpu,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  RotateCcw,
  FastForward,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

type PdaLanguageMode = 'anbn' | 'parens';

interface PdaSnapshot {
  step: number;
  state: 'q₀' | 'q₁' | 'q₂' | 'q_reject';
  pointer: number; // index on input string (input.length means end-of-tape ε)
  readSymbol: string;
  poppedSymbol: string;
  pushedSymbols: string;
  stack: string[]; // index 0 is TOP of stack, last element is Z₀
  ruleFormula: string;
  explanation: string;
  actionTag: 'INIT' | 'PUSH' | 'POP' | 'ACCEPT' | 'REJECT';
  halted: boolean;
  accepted: boolean | null;
}

const PDA_PRESETS: { label: string; value: string; mode: PdaLanguageMode }[] = [
  { label: 'aabb', value: 'aabb', mode: 'anbn' },
  { label: 'aaabbb', value: 'aaabbb', mode: 'anbn' },
  { label: '(())', value: '(())', mode: 'parens' },
  { label: '((()))', value: '((()))', mode: 'parens' },
  { label: 'aab (Uji Tolak)', value: 'aab', mode: 'anbn' },
  { label: '(() (Uji Tolak)', value: '(()', mode: 'parens' },
];

function simulatePda(rawInput: string, mode: PdaLanguageMode): PdaSnapshot[] {
  const input = rawInput.trim();
  const snapshots: PdaSnapshot[] = [];
  let stack: string[] = ['Z₀'];
  let state: PdaSnapshot['state'] = 'q₀';
  let ptr = 0;
  let step = 0;

  snapshots.push({
    step: 0,
    state: 'q₀',
    pointer: 0,
    readSymbol: '—',
    poppedSymbol: '—',
    pushedSymbols: 'Z₀',
    stack: [...stack],
    ruleFormula: 'Konfigurasi Awal (q₀, w, Z₀)',
    explanation:
      'Mesin berada pada state awal q₀ dengan penanda dasar Z₀ di dalam LIFO Stack.',
    actionTag: 'INIT',
    halted: false,
    accepted: null,
  });

  if (input.length === 0) {
    snapshots.push({
      step: 1,
      state: 'q_reject',
      pointer: 0,
      readSymbol: 'ε',
      poppedSymbol: 'Z₀',
      pushedSymbols: 'Z₀',
      stack: [...stack],
      ruleFormula: 'δ(q₀, ε, Z₀) = ∅',
      explanation:
        'Untai kosong ditolak karena bahasa mensyaratkan minimal satu pasangan simbol (n ≥ 1).',
      actionTag: 'REJECT',
      halted: true,
      accepted: false,
    });
    return snapshots;
  }

  if (mode === 'anbn') {
    while (ptr < input.length) {
      step++;
      const ch = input[ptr];
      const top = stack[0] ?? '∅';

      if (state === 'q₀' && ch === 'a' && (top === 'Z₀' || top === 'A')) {
        stack = ['A', ...stack];
        ptr++;
        snapshots.push({
          step,
          state: 'q₀',
          pointer: ptr,
          readSymbol: 'a',
          poppedSymbol: top,
          pushedSymbols: `A${top}`,
          stack: [...stack],
          ruleFormula: `δ(q₀, a, ${top}) → (q₀, A${top})`,
          explanation:
            'Membaca simbol "a": melakukan PUSH simbol A ke puncak Stack untuk mencatat satu kemunculan "a".',
          actionTag: 'PUSH',
          halted: false,
          accepted: null,
        });
      } else if (state === 'q₀' && ch === 'b' && top === 'A') {
        stack = stack.slice(1);
        state = 'q₁';
        ptr++;
        snapshots.push({
          step,
          state: 'q₁',
          pointer: ptr,
          readSymbol: 'b',
          poppedSymbol: 'A',
          pushedSymbols: 'ε',
          stack: [...stack],
          ruleFormula: 'δ(q₀, b, A) → (q₁, ε)',
          explanation:
            'Membaca "b" pertama: melakukan POP satu simbol A dari puncak Stack dan berpindah ke state pencocokan q₁.',
          actionTag: 'POP',
          halted: false,
          accepted: null,
        });
      } else if (state === 'q₁' && ch === 'b' && top === 'A') {
        stack = stack.slice(1);
        ptr++;
        snapshots.push({
          step,
          state: 'q₁',
          pointer: ptr,
          readSymbol: 'b',
          poppedSymbol: 'A',
          pushedSymbols: 'ε',
          stack: [...stack],
          ruleFormula: 'δ(q₁, b, A) → (q₁, ε)',
          explanation:
            'Membaca "b" berikutnya pada state q₁: melakukan POP satu simbol A yang berpasangan.',
          actionTag: 'POP',
          halted: false,
          accepted: null,
        });
      } else {
        let errReason = `Tidak ada aturan transisi dari (${state}, '${ch}', ${top}).`;
        if (ch !== 'a' && ch !== 'b') {
          errReason = `Simbol '${ch}' tidak termasuk alfabet masukan Σ = {a, b}.`;
        } else if (state === 'q₀' && ch === 'b' && top === 'Z₀') {
          errReason =
            'Ditolak: membaca "b" saat Stack masih di dasar Z₀ (belum ada simbol "a" yang di-PUSH).';
        } else if (state === 'q₁' && ch === 'a') {
          errReason =
            'Ditolak: simbol "a" muncul kembali setelah fase pembacaan "b" dimulai pada state q₁.';
        } else if (state === 'q₁' && ch === 'b' && top === 'Z₀') {
          errReason =
            'Ditolak (Stack Underflow): membaca "b" berlebih ketika seluruh simbol A sudah habis di-POP.';
        }

        snapshots.push({
          step,
          state: 'q_reject',
          pointer: ptr,
          readSymbol: ch,
          poppedSymbol: top,
          pushedSymbols: top,
          stack: [...stack],
          ruleFormula: `δ(${state}, ${ch}, ${top}) = ∅`,
          explanation: errReason,
          actionTag: 'REJECT',
          halted: true,
          accepted: false,
        });
        return snapshots;
      }
    }

    // Input tape exhausted: check ε transition to final state q₂
    step++;
    const finalTop = stack[0] ?? '∅';
    if (state === 'q₁' && finalTop === 'Z₀') {
      snapshots.push({
        step,
        state: 'q₂',
        pointer: ptr,
        readSymbol: 'ε',
        poppedSymbol: 'Z₀',
        pushedSymbols: 'Z₀',
        stack: [...stack],
        ruleFormula: 'δ(q₁, ε, Z₀) → (q₂, Z₀)',
        explanation:
          'Pita masukan habis dibaca dan puncak Stack tepat kembali ke Z₀. Mesin berpindah ke Final State q₂ ∈ F (Accepted).',
        actionTag: 'ACCEPT',
        halted: true,
        accepted: true,
      });
    } else {
      const countLeft = stack.filter((s) => s === 'A').length;
      const reason =
        state === 'q₀'
          ? `Pita masukan habis pada state q₀ tanpa membaca satupun simbol "b" (tersisa ${countLeft} simbol A di Stack).`
          : `Pita masukan habis, namun Stack masih menyisakan ${countLeft} simbol A yang belum memiliki pasangan "b".`;
      snapshots.push({
        step,
        state: 'q_reject',
        pointer: ptr,
        readSymbol: 'ε',
        poppedSymbol: finalTop,
        pushedSymbols: finalTop,
        stack: [...stack],
        ruleFormula: `δ(${state}, ε, ${finalTop}) = ∅`,
        explanation: reason,
        actionTag: 'REJECT',
        halted: true,
        accepted: false,
      });
    }

    return snapshots;
  }

  // Mode: Balanced Parentheses
  while (ptr < input.length) {
    step++;
    const ch = input[ptr];
    const top = stack[0] ?? '∅';

    if ((state === 'q₀' || state === 'q₁') && ch === '(' && (top === 'Z₀' || top === 'P')) {
      const prevState = state;
      state = 'q₁';
      stack = ['P', ...stack];
      ptr++;
      snapshots.push({
        step,
        state: 'q₁',
        pointer: ptr,
        readSymbol: '(',
        poppedSymbol: top,
        pushedSymbols: `P${top}`,
        stack: [...stack],
        ruleFormula: `δ(${prevState}, '(', ${top}) → (q₁, P${top})`,
        explanation:
          'Membaca kurung buka "(": melakukan PUSH token P ke puncak Stack untuk menandai blok terbuka.',
        actionTag: 'PUSH',
        halted: false,
        accepted: null,
      });
    } else if (state === 'q₁' && ch === ')' && top === 'P') {
      stack = stack.slice(1);
      ptr++;
      snapshots.push({
        step,
        state: 'q₁',
        pointer: ptr,
        readSymbol: ')',
        poppedSymbol: 'P',
        pushedSymbols: 'ε',
        stack: [...stack],
        ruleFormula: "δ(q₁, ')', P) → (q₁, ε)",
        explanation:
          'Membaca kurung tutup ")": melakukan POP satu token P paling atas dari Stack (LIFO).',
        actionTag: 'POP',
        halted: false,
        accepted: null,
      });
    } else {
      let errReason = `Tidak ada aturan transisi untuk (${state}, '${ch}', ${top}).`;
      if (ch !== '(' && ch !== ')') {
        errReason = `Simbol '${ch}' bukan bagian dari alfabet kurung Σ = { '(', ')' }.`;
      } else if (ch === ')' && top === 'Z₀') {
        errReason =
          'Ditolak: membaca kurung tutup ")" saat Stack berada di dasar Z₀ (tidak ada kurung buka yang menunggu ditutup).';
      }

      snapshots.push({
        step,
        state: 'q_reject',
        pointer: ptr,
        readSymbol: ch,
        poppedSymbol: top,
        pushedSymbols: top,
        stack: [...stack],
        ruleFormula: `δ(${state}, '${ch}', ${top}) = ∅`,
        explanation: errReason,
        actionTag: 'REJECT',
        halted: true,
        accepted: false,
      });
      return snapshots;
    }
  }

  // End of tape check for Balanced Parentheses
  step++;
  const finalTop = stack[0] ?? '∅';
  if (state === 'q₁' && finalTop === 'Z₀') {
    snapshots.push({
      step,
      state: 'q₂',
      pointer: ptr,
      readSymbol: 'ε',
      poppedSymbol: 'Z₀',
      pushedSymbols: 'Z₀',
      stack: [...stack],
      ruleFormula: 'δ(q₁, ε, Z₀) → (q₂, Z₀)',
      explanation:
        'Seluruh kurung buka telah ditutup sempurna dan puncak Stack kembali ke Z₀. Mesin berhenti di Final State q₂ ∈ F (Accepted).',
      actionTag: 'ACCEPT',
      halted: true,
      accepted: true,
    });
  } else {
    const openLeft = stack.filter((s) => s === 'P').length;
    snapshots.push({
      step,
      state: 'q_reject',
      pointer: ptr,
      readSymbol: 'ε',
      poppedSymbol: finalTop,
      pushedSymbols: finalTop,
      stack: [...stack],
      ruleFormula: `δ(${state}, ε, ${finalTop}) = ∅`,
      explanation: `Ditolak: pita masukan selesai dibaca, tetapi masih terdapat ${openLeft} token P di dalam Stack (kurung buka belum ditutup).`,
      actionTag: 'REJECT',
      halted: true,
      accepted: false,
    });
  }

  return snapshots;
}

export const PdaStackSimulator: React.FC<{
  externalSample?: { input: string; mode: PdaLanguageMode; nonce: number } | null;
}> = ({ externalSample }) => {
  const [inputStr, setInputStr] = useState<string>('aabb');
  const [mode, setMode] = useState<PdaLanguageMode>('anbn');
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (externalSample) {
      setIsPlaying(false);
      setMode(externalSample.mode);
      setInputStr(externalSample.input);
      setStepIdx(0);
    }
  }, [externalSample]);

  const snapshots = useMemo(() => simulatePda(inputStr, mode), [inputStr, mode]);
  const safeIdx = Math.min(stepIdx, snapshots.length - 1);
  const current = snapshots[safeIdx];
  const finalSnap = snapshots[snapshots.length - 1];
  const isAtEnd = safeIdx === snapshots.length - 1;

  useEffect(() => {
    if (!isPlaying) return;
    if (safeIdx >= snapshots.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, snapshots.length - 1));
    }, 900);
    return () => window.clearTimeout(timer);
  }, [isPlaying, safeIdx, snapshots.length]);

  const handleInputChange = (val: string) => {
    setIsPlaying(false);
    setInputStr(val);
    setStepIdx(0);
    if (val.includes('(') || val.includes(')')) {
      setMode('parens');
    } else if (val.includes('a') || val.includes('b')) {
      setMode('anbn');
    }
  };

  const tapeCells = [...inputStr.trim().split(''), 'ε'];

  return (
    <div id="sim-pda" className="editorial-card p-5 sm:p-7 scroll-mt-24">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-blush-border">
        <div className="flex items-center gap-2">
          <span className="meta-tag bg-blush border border-blush-border px-2.5 py-1 rounded-full">
            SIMULATOR INTERAKTIF 04
          </span>
          <span className="meta-tag">PUSHDOWN AUTOMATON (LIFO STACK)</span>
        </div>
        <span className="font-mono text-xs font-semibold text-rose-dusty bg-blush border border-blush-border px-2.5 py-1 rounded-md">
          M = ({'{q₀,q₁,q₂}'}, {mode === 'anbn' ? '{a,b}' : '{(,)}'},{' '}
          {mode === 'anbn' ? '{A,Z₀}' : '{P,Z₀}'}, δ, q₀, Z₀, {'{q₂}'})
        </span>
      </div>

      <div className="mt-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal flex items-center gap-2">
          <Cpu className="w-5 h-5 text-rose-dusty shrink-0" />
          <span>Live Pushdown Automaton Stack &amp; State Simulator</span>
        </h3>

        <div className="inline-flex rounded-lg border border-blush-border bg-alabaster p-1 self-start">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setMode('anbn');
              if (inputStr.includes('(') || inputStr.includes(')')) setInputStr('aabb');
              setStepIdx(0);
            }}
            className={`px-3 py-1 rounded-md text-xs font-mono font-semibold transition-all ${
              mode === 'anbn'
                ? 'bg-rose-dusty text-white'
                : 'text-charcoal hover:bg-blush'
            }`}
          >
            PDA Bahasa aⁿbⁿ
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setMode('parens');
              if (!inputStr.includes('(') && !inputStr.includes(')')) setInputStr('(())');
              setStepIdx(0);
            }}
            className={`px-3 py-1 rounded-md text-xs font-mono font-semibold transition-all ${
              mode === 'parens'
                ? 'bg-rose-dusty text-white'
                : 'text-charcoal hover:bg-blush'
            }`}
          >
            PDA Kurung (( ))
          </button>
        </div>
      </div>

      {/* Presets & Custom Input */}
      <div className="mt-4 bg-alabaster border border-blush-border rounded-xl p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="meta-tag mr-1">PRESET UJI:</span>
          {PDA_PRESETS.map((pr) => {
            const active = inputStr.trim() === pr.value && mode === pr.mode;
            return (
              <button
                key={pr.label}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setMode(pr.mode);
                  setInputStr(pr.value);
                  setStepIdx(0);
                }}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold border transition-all ${
                  active
                    ? 'bg-rose-dusty text-white border-rose-dusty'
                    : 'bg-white text-charcoal border-blush-border hover:bg-blush hover:border-rose-soft'
                }`}
              >
                {pr.label}
              </button>
            );
          })}
        </div>

        <div className="mt-3.5 flex flex-col sm:flex-row sm:items-center gap-2.5">
          <label
            htmlFor="pda-custom-input"
            className="text-xs sm:text-sm font-semibold text-charcoal shrink-0"
          >
            Input Pita Kustom:
          </label>
          <input
            id="pda-custom-input"
            type="text"
            maxLength={14}
            value={inputStr}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder={mode === 'anbn' ? 'Ketik mis. aaabbb atau aab' : 'Ketik mis. (()())'}
            className="w-full sm:max-w-xs px-3.5 py-2 rounded-lg bg-white border border-blush-border font-mono text-sm text-charcoal focus:outline-none focus:border-rose-dusty"
          />
          <span className="text-xs font-medium text-charcoal">
            Prediksi Akhir:{' '}
            <strong
              className={`font-mono ${
                finalSnap.accepted ? 'text-emerald-800' : 'text-rose-800'
              }`}
            >
              {finalSnap.accepted ? 'Accepted' : 'Rejected'} ({snapshots.length - 1} langkah)
            </strong>
          </span>
        </div>
      </div>

      {/* Transport Controls */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 bg-white border border-blush-border rounded-xl p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={safeIdx === 0}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((p) => Math.max(0, p - 1));
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold border border-blush-border bg-alabaster text-charcoal hover:bg-blush disabled:opacity-40 disabled:pointer-events-none"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>

          <button
            type="button"
            disabled={isAtEnd}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((p) => Math.min(snapshots.length - 1, p + 1));
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-rose-dusty text-white hover:bg-charcoal disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            <span>Langkah Berikutnya</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (isAtEnd) {
                setStepIdx(0);
                setIsPlaying(true);
              } else {
                setIsPlaying((p) => !p);
              }
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border border-rose-soft bg-blush text-rose-dusty hover:border-rose-dusty"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Jeda Otomatis' : 'Putar Otomatis'}</span>
          </button>

          <button
            type="button"
            disabled={isAtEnd}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(snapshots.length - 1);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold border border-blush-border bg-white text-charcoal hover:bg-blush disabled:opacity-40 disabled:pointer-events-none"
          >
            <FastForward className="w-3.5 h-3.5" />
            <span>Hasil Akhir</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(0);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold border border-blush-border bg-white text-charcoal hover:bg-alabaster"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>

        {/* Verdict / Status Pill */}
        <div>
          {current.accepted === true && (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-emerald-100 text-emerald-900 border border-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              VERDICT: ACCEPTED
            </span>
          )}
          {current.accepted === false && (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-rose-100 text-rose-900 border border-rose-400">
              <XCircle className="w-4 h-4" />
              VERDICT: REJECTED
            </span>
          )}
          {current.accepted === null && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-xs font-semibold bg-blush text-rose-dusty border border-blush-border">
              Langkah {safeIdx} / {snapshots.length - 1} • Aktif
            </span>
          )}
        </div>
      </div>

      {/* Input Tape & State + LIFO Stack Grid */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 7 cols: Input Tape + State Machine Diagram + Explanation */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* Input Tape */}
          <div className="bg-alabaster border border-blush-border rounded-xl p-4">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="meta-tag">INPUT TAPE &amp; READ HEAD POINTER</span>
              <span className="font-mono text-xs font-semibold text-charcoal">
                Posisi Kepala Baca: Indeks {current.pointer}
              </span>
            </div>

            <div className="flex flex-wrap items-end gap-2 pt-4">
              {tapeCells.map((cell, idx) => {
                const isHead = idx === current.pointer;
                const isConsumed = idx < current.pointer;
                return (
                  <div key={idx} className="flex flex-col items-center">
                    <span
                      className={`font-mono text-[10px] font-bold mb-1 transition-opacity ${
                        isHead ? 'text-rose-dusty opacity-100' : 'opacity-0'
                      }`}
                    >
                      ▼ HEAD
                    </span>
                    <div
                      className={`w-10 h-10 rounded-lg font-mono text-sm font-bold flex items-center justify-center border transition-all ${
                        isHead
                          ? 'bg-rose-dusty text-white border-rose-dusty shadow-sm scale-105'
                          : isConsumed
                          ? 'bg-blush/60 text-charcoal border-blush-border'
                          : 'bg-white text-charcoal border-blush-border'
                      }`}
                    >
                      {cell}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* State Control Unit & SVG State Diagram */}
          <div className="bg-white border border-blush-border rounded-xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="meta-tag">CONTROL UNIT &amp; STATE AKTIF</span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-charcoal">State Saat Ini:</span>
                <span
                  className={`px-2.5 py-0.5 rounded-md font-mono text-xs font-bold border ${
                    current.state === 'q₂'
                      ? 'bg-emerald-100 text-emerald-900 border-emerald-400'
                      : current.state === 'q_reject'
                      ? 'bg-rose-100 text-rose-900 border-rose-400'
                      : 'bg-rose-dusty text-white border-rose-dusty'
                  }`}
                >
                  {current.state}
                </span>
              </div>
            </div>

            <svg
              viewBox="0 0 430 118"
              className="w-full h-auto bg-alabaster rounded-xl border border-blush-border p-2"
              role="img"
              aria-label="Diagram Transisi State Pushdown Automaton"
            >
              <defs>
                <marker
                  id="pda-arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#BE4B6E" />
                </marker>
              </defs>

              {/* Start arrow */}
              <line
                x1="16"
                y1="66"
                x2="52"
                y2="66"
                stroke="#BE4B6E"
                strokeWidth="2"
                markerEnd="url(#pda-arrow)"
              />

              {/* Self loop q₀ */}
              <path
                d="M 70 42 C 58 10, 102 10, 90 42"
                fill="none"
                stroke="#D97793"
                strokeWidth="1.75"
                markerEnd="url(#pda-arrow)"
              />
              <text
                x="80"
                y="14"
                textAnchor="middle"
                className="font-mono text-[10px] font-semibold"
                fill="#1E1A1B"
              >
                {mode === 'anbn' ? 'a, Z₀/AZ₀ | a, A/AA' : "start '('"}
              </text>

              {/* q₀ -> q₁ */}
              <line
                x1="106"
                y1="66"
                x2="184"
                y2="66"
                stroke="#BE4B6E"
                strokeWidth="2"
                markerEnd="url(#pda-arrow)"
              />
              <text
                x="145"
                y="57"
                textAnchor="middle"
                className="font-mono text-[10px] font-semibold"
                fill="#1E1A1B"
              >
                {mode === 'anbn' ? 'b, A → ε' : "'(', Z₀ → PZ₀"}
              </text>

              {/* Self loop q₁ */}
              <path
                d="M 202 42 C 190 10, 234 10, 222 42"
                fill="none"
                stroke="#D97793"
                strokeWidth="1.75"
                markerEnd="url(#pda-arrow)"
              />
              <text
                x="212"
                y="14"
                textAnchor="middle"
                className="font-mono text-[10px] font-semibold"
                fill="#1E1A1B"
              >
                {mode === 'anbn' ? 'b, A → ε' : "'(' PUSH P | ')' POP P"}
              </text>

              {/* q₁ -> q₂ */}
              <line
                x1="238"
                y1="66"
                x2="322"
                y2="66"
                stroke="#BE4B6E"
                strokeWidth="2"
                markerEnd="url(#pda-arrow)"
              />
              <text
                x="280"
                y="57"
                textAnchor="middle"
                className="font-mono text-[10px] font-semibold"
                fill="#1E1A1B"
              >
                ε, Z₀ → Z₀
              </text>

              {/* Node q₀ */}
              <circle
                cx="80"
                cy="66"
                r="24"
                fill={current.state === 'q₀' ? '#BE4B6E' : '#FFFFFF'}
                stroke="#BE4B6E"
                strokeWidth="2.2"
              />
              <text
                x="80"
                y="70"
                textAnchor="middle"
                className="font-mono text-[13px] font-bold"
                fill={current.state === 'q₀' ? '#FFFFFF' : '#1E1A1B'}
              >
                q₀
              </text>

              {/* Node q₁ */}
              <circle
                cx="212"
                cy="66"
                r="24"
                fill={current.state === 'q₁' ? '#BE4B6E' : '#FFFFFF'}
                stroke="#BE4B6E"
                strokeWidth="2.2"
              />
              <text
                x="212"
                y="70"
                textAnchor="middle"
                className="font-mono text-[13px] font-bold"
                fill={current.state === 'q₁' ? '#FFFFFF' : '#1E1A1B'}
              >
                q₁
              </text>

              {/* Final Node q₂ (double circle) */}
              <circle
                cx="352"
                cy="66"
                r="26"
                fill={current.state === 'q₂' ? '#DCFCE7' : '#FFFFFF'}
                stroke={current.state === 'q₂' ? '#15803D' : '#BE4B6E'}
                strokeWidth="2.2"
              />
              <circle
                cx="352"
                cy="66"
                r="21"
                fill="none"
                stroke={current.state === 'q₂' ? '#15803D' : '#BE4B6E'}
                strokeWidth="1.6"
              />
              <text
                x="352"
                y="70"
                textAnchor="middle"
                className="font-mono text-[13px] font-bold"
                fill={current.state === 'q₂' ? '#14532D' : '#1E1A1B'}
              >
                q₂
              </text>
            </svg>

            {/* Active Transition Explanation */}
            <div
              className={`mt-3.5 rounded-xl p-3.5 border ${
                current.accepted === true
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : current.accepted === false
                  ? 'bg-rose-50 border-rose-300 text-rose-950'
                  : 'bg-blush border-blush-border text-charcoal'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs sm:text-sm font-bold">
                  {current.ruleFormula}
                </span>
                <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-white border border-blush-border text-rose-dusty">
                  {current.actionTag}
                </span>
              </div>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed">{current.explanation}</p>
            </div>
          </div>
        </div>

        {/* Right 5 cols: Animated Vertical LIFO Stack */}
        <div className="lg:col-span-5 bg-alabaster border border-blush-border rounded-xl p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="meta-tag">MEMORI LIFO STACK</span>
              <span className="font-mono text-xs font-semibold text-charcoal">
                Tinggi Stack: {current.stack.length} blok
              </span>
            </div>

            {/* Visual U-shaped Stack Container */}
            <div className="mt-4 flex flex-col items-center justify-end min-h-[250px] bg-white border border-blush-border rounded-xl p-4">
              <div className="w-48 border-l-4 border-r-4 border-b-4 border-charcoal rounded-b-xl px-3 pt-4 pb-2.5 min-h-[200px] flex flex-col justify-end gap-2 bg-alabaster/60">
                {current.stack.map((sym, idx) => {
                  const isTop = idx === 0;
                  const isBase = sym === 'Z₀';
                  return (
                    <div
                      key={`${idx}-${sym}`}
                      className={`w-full py-2 px-3 rounded-lg font-mono text-sm font-bold flex items-center justify-between border transition-all duration-300 ${
                        isTop && current.actionTag === 'PUSH'
                          ? 'bg-rose-dusty text-white border-rose-dusty shadow-sm -translate-y-0.5'
                          : isBase
                          ? 'bg-charcoal text-white border-charcoal'
                          : 'bg-blush text-charcoal border-rose-soft'
                      }`}
                    >
                      <span>{sym}</span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider">
                        {isTop ? '← TOP' : isBase ? 'BOTTOM' : ''}
                      </span>
                    </div>
                  );
                })}
              </div>
              <span className="mt-2 font-mono text-[11px] font-semibold text-charcoal">
                Last-In, First-Out (LIFO)
              </span>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 text-center font-mono text-xs">
            <div className="bg-white border border-blush-border rounded-lg p-2">
              <span className="meta-tag block">READ</span>
              <strong className="text-charcoal text-sm">{current.readSymbol}</strong>
            </div>
            <div className="bg-white border border-blush-border rounded-lg p-2">
              <span className="meta-tag block">POP</span>
              <strong className="text-rose-dusty text-sm">{current.poppedSymbol}</strong>
            </div>
            <div className="bg-white border border-blush-border rounded-lg p-2">
              <span className="meta-tag block">PUSH</span>
              <strong className="text-charcoal text-sm">{current.pushedSymbols}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Transition Log Table */}
      <div className="mt-5 bg-alabaster border border-blush-border rounded-xl p-4">
        <span className="meta-tag">LOG TRANSISI MESIN PDA (KLIK BARIS UNTUK MELOMPAT)</span>
        <div className="mt-2.5 overflow-x-auto max-h-56 overflow-y-auto">
          <table className="w-full text-left border-collapse font-mono text-xs">
            <thead>
              <tr className="border-b border-blush-border text-charcoal bg-white">
                <th className="py-2 px-3">#</th>
                <th className="py-2 px-3">State</th>
                <th className="py-2 px-3">Baca</th>
                <th className="py-2 px-3">Aturan Transisi δ</th>
                <th className="py-2 px-3">Isi Stack (Top → Bottom)</th>
              </tr>
            </thead>
            <tbody>
              {snapshots.slice(0, safeIdx + 1).map((snap) => {
                const activeRow = snap.step === safeIdx;
                return (
                  <tr
                    key={snap.step}
                    onClick={() => {
                      setIsPlaying(false);
                      setStepIdx(snap.step);
                    }}
                    className={`cursor-pointer border-b border-blush-border/70 transition-colors ${
                      activeRow
                        ? 'bg-blush font-semibold text-charcoal'
                        : 'bg-white/70 text-charcoal hover:bg-blush/50'
                    }`}
                  >
                    <td className="py-2 px-3">{snap.step}</td>
                    <td className="py-2 px-3">{snap.state}</td>
                    <td className="py-2 px-3">{snap.readSymbol}</td>
                    <td className="py-2 px-3 text-rose-dusty">{snap.ruleFormula}</td>
                    <td className="py-2 px-3">[{snap.stack.join(', ')}]</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
