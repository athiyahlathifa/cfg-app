import React, { useState, useMemo } from 'react';
import { GitCompare, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';

type PatternMode = 'anbn' | 'parens';

interface PresetSample {
  label: string;
  input: string;
  mode: PatternMode;
}

const PRESETS: PresetSample[] = [
  { label: 'aabb (n=2)', input: 'aabb', mode: 'anbn' },
  { label: 'aaabbb (n=3)', input: 'aaabbb', mode: 'anbn' },
  { label: 'aab (Tidak Seimbang)', input: 'aab', mode: 'anbn' },
  { label: '(())', input: '(())', mode: 'parens' },
  { label: '((()))', input: '((()))', mode: 'parens' },
  { label: '(() (Kurang Tutup)', input: '(()', mode: 'parens' },
];

interface PairArc {
  leftIdx: number;
  rightIdx: number;
  depth: number;
}

interface ComparisonResult {
  mode: PatternMode;
  cleanInput: string;
  // Bounded 2-state counter FA vs Naive Regex a+b+ analysis
  faBoundedStatesLimit: number;
  faOverflowedAt: number | null;
  faFalsePositiveOnRegex: boolean;
  faVerdictTitle: string;
  faFailureReason: string;
  faTraceSteps: { char: string; idx: number; stateLabel: string; overflow: boolean }[];
  // CFG analysis
  cfgAccepted: boolean;
  cfgDerivationSteps: string[];
  cfgReason: string;
  arcs: PairArc[];
  unmatchedIndices: number[];
}

function analyzeInput(rawInput: string, forcedMode?: PatternMode): ComparisonResult {
  const cleanInput = rawInput.trim();
  const autoMode: PatternMode =
    forcedMode ??
    (cleanInput.includes('(') || cleanInput.includes(')') ? 'parens' : 'anbn');

  const FA_MAX_COUNT = 2; // Finite Automaton dengan batas maksimum 2 state hitung (q₀, q₁, q₂)

  if (autoMode === 'anbn') {
    // Trace FA with max 2 count states vs arbitrary n
    const faTraceSteps: ComparisonResult['faTraceSteps'] = [];
    let faOverflowedAt: number | null = null;
    let countA = 0;
    let seenB = false;
    let invalidOrderOrChar = false;

    for (let i = 0; i < cleanInput.length; i++) {
      const ch = cleanInput[i];
      if (ch === 'a' && !seenB) {
        countA++;
        if (countA > FA_MAX_COUNT) {
          if (faOverflowedAt === null) faOverflowedAt = i;
          faTraceSteps.push({
            char: ch,
            idx: i,
            stateLabel: 'q₂ (siklus!)',
            overflow: true,
          });
        } else {
          faTraceSteps.push({
            char: ch,
            idx: i,
            stateLabel: `q_${countA}`,
            overflow: false,
          });
        }
      } else if (ch === 'b') {
        seenB = true;
        faTraceSteps.push({
          char: ch,
          idx: i,
          stateLabel: countA > FA_MAX_COUNT ? 'q_?(lupa n)' : 'q_b',
          overflow: countA > FA_MAX_COUNT,
        });
      } else {
        invalidOrderOrChar = true;
        faTraceSteps.push({
          char: ch,
          idx: i,
          stateLabel: 'q_err',
          overflow: true,
        });
      }
    }

    // Exact CFG check for L = { a^n b^n | n >= 1 }
    let aLen = 0;
    let i = 0;
    while (i < cleanInput.length && cleanInput[i] === 'a') {
      aLen++;
      i++;
    }
    let bLen = 0;
    while (i < cleanInput.length && cleanInput[i] === 'b') {
      bLen++;
      i++;
    }
    const onlyABInOrder = i === cleanInput.length && cleanInput.length > 0 && !invalidOrderOrChar;
    const cfgAccepted = onlyABInOrder && aLen >= 1 && aLen === bLen;

    const arcs: PairArc[] = [];
    const unmatchedIndices: number[] = [];

    if (onlyABInOrder) {
      const pairs = Math.min(aLen, bLen);
      for (let p = 0; p < pairs; p++) {
        arcs.push({
          leftIdx: p,
          rightIdx: aLen + bLen - 1 - p,
          depth: pairs - p,
        });
      }
      if (aLen > bLen) {
        for (let k = bLen; k < aLen; k++) unmatchedIndices.push(k);
      } else if (bLen > aLen) {
        for (let k = aLen; k < aLen + (bLen - aLen); k++) unmatchedIndices.push(k);
      }
    } else {
      for (let k = 0; k < cleanInput.length; k++) unmatchedIndices.push(k);
    }

    const cfgDerivationSteps: string[] = ['S'];
    if (cfgAccepted) {
      for (let step = 1; step < aLen; step++) {
        cfgDerivationSteps.push(`${'a'.repeat(step)}S${'b'.repeat(step)}`);
      }
      cfgDerivationSteps.push(`${'a'.repeat(aLen)}${'b'.repeat(bLen)}`);
    }

    const faFalsePositiveOnRegex = onlyABInOrder && aLen >= 1 && bLen >= 1 && aLen !== bLen;

    let faVerdictTitle = 'Gagal Secara Umum (Zero Auxiliary Memory)';
    let faFailureReason = '';

    if (faFalsePositiveOnRegex) {
      faVerdictTitle = 'Gagal Membedakan Jumlah (False Positive pada Regex a⁺b⁺)';
      faFailureReason = `Regular Expression a⁺b⁺ menerima "${cleanInput}" secara keliru karena Finite Automaton tidak memiliki pencacah untuk mendeteksi bahwa jumlah a (${aLen}) ≠ jumlah b (${bLen}).`;
    } else if (faOverflowedAt !== null) {
      faVerdictTitle = `Kehabisan State pada Indeks ke-${faOverflowedAt + 1} (Pumping Lemma)`;
      faFailureReason = `FA dengan batas state tetap (misal maks ${FA_MAX_COUNT} pencacah) terjebak dalam siklus berulang saat membaca a ke-${aLen}. Tanpa memori Stack, FA kehilangan jumlah pasti simbol 'a' yang harus dijodohkan.`;
    } else if (cfgAccepted) {
      faVerdictTitle = `Hanya Berhasil Lokal (n ≤ ${FA_MAX_COUNT}), Runtuh Saat n Bertambah`;
      faFailureReason = `Untuk "${cleanInput}" (n=${aLen}), kita memang bisa merancang DFA khusus ber-state tetap, tetapi DFA tersebut langsung gagal begitu input diperpanjang menjadi a³b³ atau a¹⁰⁰b¹⁰⁰ karena ketiadaan memori dinamis.`;
    } else {
      faVerdictTitle = 'Untai Tidak Valid';
      faFailureReason =
        'Untai tidak memenuhi urutan simbol a diikuti simbol b dalam jumlah seimbang.';
    }

    const cfgReason = cfgAccepted
      ? `Diterima (Accepted): aturan rekursif S → aSb diterapkan ${
          aLen - 1
        } kali lalu ditutup S → ab, menjodohkan tepat ${aLen} pasang simbol luar-ke-dalam.`
      : cleanInput.length === 0
      ? 'Ditolak (Rejected): bahasa L = { aⁿbⁿ | n ≥ 1 } mewajibkan minimal satu pasang ab.'
      : !onlyABInOrder
      ? 'Ditolak (Rejected): terdapat simbol di luar {a, b} atau urutan b muncul sebelum a selesai.'
      : `Ditolak (Rejected): jumlah simbol a (${aLen}) tidak sama dengan jumlah simbol b (${bLen}).`;

    return {
      mode: 'anbn',
      cleanInput,
      faBoundedStatesLimit: FA_MAX_COUNT,
      faOverflowedAt,
      faFalsePositiveOnRegex,
      faVerdictTitle,
      faFailureReason,
      faTraceSteps,
      cfgAccepted,
      cfgDerivationSteps,
      cfgReason,
      arcs,
      unmatchedIndices,
    };
  }

  // Balanced Parentheses Mode
  const stack: number[] = [];
  const arcs: PairArc[] = [];
  const unmatchedIndices: number[] = [];
  const faTraceSteps: ComparisonResult['faTraceSteps'] = [];
  let faOverflowedAt: number | null = null;
  let depth = 0;
  let invalidChar = false;

  for (let i = 0; i < cleanInput.length; i++) {
    const ch = cleanInput[i];
    if (ch === '(') {
      depth++;
      stack.push(i);
      const overflow = depth > FA_MAX_COUNT;
      if (overflow && faOverflowedAt === null) faOverflowedAt = i;
      faTraceSteps.push({
        char: ch,
        idx: i,
        stateLabel: overflow ? 'q₂ (siklus!)' : `q_${depth}`,
        overflow,
      });
    } else if (ch === ')') {
      if (stack.length > 0) {
        const leftIdx = stack.pop()!;
        arcs.push({ leftIdx, rightIdx: i, depth: stack.length + 1 });
        depth = Math.max(0, depth - 1);
        faTraceSteps.push({
          char: ch,
          idx: i,
          stateLabel: faOverflowedAt !== null ? 'q_?(lupa)' : `q_${depth}`,
          overflow: faOverflowedAt !== null,
        });
      } else {
        unmatchedIndices.push(i);
        faTraceSteps.push({
          char: ch,
          idx: i,
          stateLabel: 'q_err',
          overflow: true,
        });
      }
    } else {
      invalidChar = true;
      unmatchedIndices.push(i);
      faTraceSteps.push({
        char: ch,
        idx: i,
        stateLabel: 'q_err',
        overflow: true,
      });
    }
  }

  while (stack.length > 0) {
    unmatchedIndices.push(stack.pop()!);
  }

  const cfgAccepted =
    cleanInput.length > 0 && !invalidChar && unmatchedIndices.length === 0;

  const cfgDerivationSteps: string[] = ['S'];
  if (cfgAccepted) {
    // Build clean outer-to-inner representation for nested parens or general notice
    if (/^\(+\)+$/.test(cleanInput)) {
      const n = cleanInput.length / 2;
      for (let step = 1; step < n; step++) {
        cfgDerivationSteps.push(`${'('.repeat(step)}S${')'.repeat(step)}`);
      }
      cfgDerivationSteps.push(cleanInput);
    } else {
      cfgDerivationSteps.push('SS / (S)');
      cfgDerivationSteps.push(cleanInput);
    }
  }

  let faVerdictTitle = '';
  let faFailureReason = '';

  if (!cfgAccepted && unmatchedIndices.length > 0) {
    faVerdictTitle = 'Tidak Dapat Melacak Kedalaman Kurung Secara Umum';
    faFailureReason = `Terdapat kurung tanpa pasangan pada posisi indeks ke-${
      unmatchedIndices[0] + 1
    }. Tanpa Stack, Regular Grammar tidak memiliki mekanisme umum untuk memvalidasi kedalaman kurung sembarang.`;
  } else if (faOverflowedAt !== null) {
    faVerdictTitle = `State Overflow pada Kedalaman Bersarang > ${FA_MAX_COUNT}`;
    faFailureReason = `Kedalaman kurung pada "${cleanInput}" melampaui jumlah state berhingga DFA pencacah (${FA_MAX_COUNT} state). DFA terpaksa memutar siklus dan kehilangan hitungan kurung buka.`;
  } else {
    faVerdictTitle = `Terbatas Hanya Kedalaman ≤ ${FA_MAX_COUNT} (Bukan Solusi Umum)`;
    faFailureReason = `Meskipun DFA ${FA_MAX_COUNT}-state dapat menghafal "${cleanInput}", Teorema Pumping Lemma membuktikan tidak ada satu pun DFA berhingga yang sanggup memvalidasi kurung bersarang untuk kedalaman n tak terbatas.`;
  }

  const cfgReason = cfgAccepted
    ? `Diterima (Accepted): aturan CFG S → (S) | SS | () menjodohkan seluruh ${arcs.length} pasang kurung buka-tutup secara presisi.`
    : cleanInput.length === 0
    ? 'Ditolak (Rejected): masukkan minimal satu pasang tanda kurung.'
    : `Ditolak (Rejected): ditemukan ${unmatchedIndices.length} simbol kurung yang tidak memiliki pasangan penutup/pembuka yang sah.`;

  return {
    mode: 'parens',
    cleanInput,
    faBoundedStatesLimit: FA_MAX_COUNT,
    faOverflowedAt,
    faFalsePositiveOnRegex: false,
    faVerdictTitle,
    faFailureReason,
    faTraceSteps,
    cfgAccepted,
    cfgDerivationSteps,
    cfgReason,
    arcs,
    unmatchedIndices,
  };
}

export const RegularVsCfgComparator: React.FC = () => {
  const [inputStr, setInputStr] = useState<string>('aaabbb');
  const [mode, setMode] = useState<PatternMode>('anbn');

  const result = useMemo(() => analyzeInput(inputStr, mode), [inputStr, mode]);

  const handleSelectPreset = (preset: PresetSample) => {
    setMode(preset.mode);
    setInputStr(preset.input);
  };

  const handleInputChange = (val: string) => {
    setInputStr(val);
    if (val.includes('(') || val.includes(')')) {
      setMode('parens');
    } else if (val.includes('a') || val.includes('b')) {
      setMode('anbn');
    }
  };

  // SVG dimensions for symmetric arc pairing diagram
  const chars = result.cleanInput.split('');
  const cellSpacing = 42;
  const sidePad = 34;
  const svgWidth = Math.max(240, chars.length * cellSpacing + sidePad * 2);
  const maxDepth = result.arcs.reduce((m, a) => Math.max(m, a.depth), 1);
  const arcBaseY = 44 + maxDepth * 18;
  const svgHeight = arcBaseY + 46;

  return (
    <div id="sim-comparator" className="editorial-card p-5 sm:p-7 scroll-mt-24">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-blush-border">
        <div className="flex items-center gap-2">
          <span className="meta-tag bg-blush border border-blush-border px-2.5 py-1 rounded-full">
            SIMULATOR INTERAKTIF 02
          </span>
          <span className="meta-tag">TYPE-3 VS TYPE-2</span>
        </div>
        <span className="font-mono text-xs font-semibold text-charcoal bg-alabaster border border-blush-border px-2.5 py-1 rounded-md">
          {mode === 'anbn' ? 'Bahasa: L = { aⁿbⁿ | n ≥ 1 }' : 'Bahasa: Kurung Seimbang'}
        </span>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal flex items-center gap-2">
          <GitCompare className="w-5 h-5 text-rose-dusty shrink-0" />
          <span>Regular Automaton vs Context-Free Grammar Comparator</span>
        </h3>

        <div className="inline-flex rounded-lg border border-blush-border bg-alabaster p-1">
          <button
            type="button"
            onClick={() => {
              setMode('anbn');
              if (inputStr.includes('(') || inputStr.includes(')')) setInputStr('aaabbb');
            }}
            className={`px-3 py-1 rounded-md text-xs font-mono font-semibold transition-all ${
              mode === 'anbn'
                ? 'bg-rose-dusty text-white'
                : 'text-charcoal hover:bg-blush'
            }`}
          >
            Pola aⁿbⁿ
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('parens');
              if (!inputStr.includes('(') && !inputStr.includes(')')) setInputStr('((()))');
            }}
            className={`px-3 py-1 rounded-md text-xs font-mono font-semibold transition-all ${
              mode === 'parens'
                ? 'bg-rose-dusty text-white'
                : 'text-charcoal hover:bg-blush'
            }`}
          >
            Kurung (( ))
          </button>
        </div>
      </div>

      {/* Preset & Custom Input Controls */}
      <div className="mt-5 bg-alabaster border border-blush-border rounded-xl p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="meta-tag mr-1">UJI PRESET:</span>
          {PRESETS.map((preset) => {
            const active = inputStr === preset.input && mode === preset.mode;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold border transition-all ${
                  active
                    ? 'bg-rose-dusty text-white border-rose-dusty'
                    : 'bg-white text-charcoal border-blush-border hover:bg-blush hover:border-rose-soft'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div className="mt-3.5 flex flex-col sm:flex-row sm:items-center gap-2.5">
          <label
            htmlFor="comparator-custom-input"
            className="text-xs sm:text-sm font-semibold text-charcoal shrink-0"
          >
            Untai Uji Kustom:
          </label>
          <input
            id="comparator-custom-input"
            type="text"
            maxLength={16}
            value={inputStr}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder={mode === 'anbn' ? 'Contoh: aaaabbbb atau aab' : 'Contoh: ((())) atau (()'}
            className="w-full sm:max-w-xs px-3.5 py-2 rounded-lg bg-white border border-blush-border font-mono text-sm text-charcoal focus:outline-none focus:border-rose-dusty"
          />
          <span className="font-mono text-xs text-charcoal bg-white border border-blush-border px-2.5 py-1.5 rounded-lg">
            Panjang |w| = {result.cleanInput.length}
          </span>
        </div>
      </div>

      {/* Side-by-side comparison */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left: Regular Grammar / Finite Automaton */}
        <div className="rounded-xl border border-blush-border bg-alabaster p-4 sm:p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="meta-tag bg-white border border-blush-border px-2.5 py-0.5 rounded-full">
                TYPE-3 • FINITE AUTOMATON
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-300">
                <AlertTriangle className="w-3.5 h-3.5" />
                Memori: 0 Stack
              </span>
            </div>

            <h4 className="font-serif text-lg sm:text-xl font-semibold text-charcoal mt-3">
              {result.faVerdictTitle}
            </h4>

            <p className="mt-2 text-sm text-charcoal-body leading-relaxed">
              {result.faFailureReason}
            </p>

            {/* Step-by-step FA State Trace */}
            <div className="mt-4 bg-white border border-blush-border rounded-xl p-3.5">
              <span className="meta-tag">JEJAK STATE DFA PENCACAH TERBATAS (MAKS 2 HITUNGAN)</span>
              {result.faTraceSteps.length === 0 ? (
                <p className="mt-2 font-mono text-xs text-charcoal">Untai kosong (ε)</p>
              ) : (
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {result.faTraceSteps.map((st) => (
                    <div
                      key={st.idx}
                      className={`px-2.5 py-1.5 rounded-lg border font-mono text-xs flex flex-col items-center ${
                        st.overflow
                          ? 'bg-rose-50 border-rose-300 text-rose-900'
                          : 'bg-alabaster border-blush-border text-charcoal'
                      }`}
                    >
                      <span className="font-bold text-sm">{st.char}</span>
                      <span className="text-[10px] mt-0.5">{st.stateLabel}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-blush-border font-mono text-xs text-charcoal">
            Keterbatasan: <span className="text-rose-dusty font-semibold">|Q| tetap</span> tidak
            mampu menyimpan kedalaman <span className="font-semibold">n → ∞</span>.
          </div>
        </div>

        {/* Right: Context-Free Grammar */}
        <div className="rounded-xl border border-rose-soft/70 bg-blush/55 p-4 sm:p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="meta-tag bg-white border border-blush-border px-2.5 py-0.5 rounded-full">
                TYPE-2 • CONTEXT-FREE GRAMMAR
              </span>
              {result.cfgAccepted ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-900 border border-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Accepted
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-900 border border-rose-300">
                  <XCircle className="w-3.5 h-3.5" />
                  Rejected
                </span>
              )}
            </div>

            <h4 className="font-serif text-lg sm:text-xl font-semibold text-charcoal mt-3">
              {mode === 'anbn'
                ? 'Produksi Rekursif: S → aSb | ab'
                : 'Produksi Bersarang: S → (S) | SS | ()'}
            </h4>

            <p className="mt-2 text-sm text-charcoal-body leading-relaxed">{result.cfgReason}</p>

            {/* Symmetric Pairing SVG Diagram */}
            <div className="mt-4 bg-white border border-blush-border rounded-xl p-3 overflow-x-auto">
              <span className="meta-tag">PENJODOHAN SIMETRIS REKURSIF (NESTED PAIRING)</span>
              {chars.length === 0 ? (
                <p className="mt-2 font-mono text-xs text-charcoal">Untai kosong (ε)</p>
              ) : (
                <svg
                  viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                  className="w-full min-w-[240px] max-h-44 mt-1"
                  role="img"
                  aria-label="Diagram Penjodohan Simetris CFG"
                >
                  {result.arcs.map((arc, idx) => {
                    const x1 = sidePad + arc.leftIdx * cellSpacing + 14;
                    const x2 = sidePad + arc.rightIdx * cellSpacing + 14;
                    const arcHeight = 16 + arc.depth * 15;
                    const y = arcBaseY;
                    const ctrlY = Math.max(8, y - arcHeight * 1.35);
                    return (
                      <path
                        key={idx}
                        d={`M ${x1} ${y - 4} Q ${(x1 + x2) / 2} ${ctrlY} ${x2} ${y - 4}`}
                        fill="none"
                        stroke="#BE4B6E"
                        strokeWidth="2.2"
                      />
                    );
                  })}

                  {chars.map((ch, idx) => {
                    const cx = sidePad + idx * cellSpacing;
                    const isUnmatched = result.unmatchedIndices.includes(idx);
                    return (
                      <g key={idx}>
                        <rect
                          x={cx}
                          y={arcBaseY}
                          width="28"
                          height="28"
                          rx="7"
                          fill={isUnmatched ? '#FFE4E6' : '#FDF2F5'}
                          stroke={isUnmatched ? '#BE123C' : '#BE4B6E'}
                          strokeWidth="1.75"
                        />
                        <text
                          x={cx + 14}
                          y={arcBaseY + 18.5}
                          textAnchor="middle"
                          className="font-mono text-[13px] font-bold"
                          fill={isUnmatched ? '#9F1239' : '#1E1A1B'}
                        >
                          {ch}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              )}
            </div>
          </div>

          {result.cfgAccepted && (
            <div className="mt-4 pt-3 border-t border-blush-border font-mono text-xs text-charcoal break-words">
              Derivasi:{' '}
              <span className="text-rose-dusty font-semibold">
                {result.cfgDerivationSteps.join(' ⇒ ')}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
