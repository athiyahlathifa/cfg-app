import React, { useState } from 'react';
import { Layers, CheckCircle2 } from 'lucide-react';

interface ChomskyLevel {
  id: 'type-3' | 'type-2' | 'type-1' | 'type-0';
  badge: string;
  name: string;
  languageClass: string;
  ruleConstraint: string;
  ruleExplanation: string;
  automaton: string;
  memoryModel: string;
  sampleLanguage: string;
  samplePractical: string;
  relationNote: string;
  isPrimaryFocus?: boolean;
}

const CHOMSKY_LEVELS: ChomskyLevel[] = [
  {
    id: 'type-3',
    badge: 'TYPE-3',
    name: 'Regular Grammar',
    languageClass: 'Regular Language (ℒ₃)',
    ruleConstraint: 'A → aB  |  A → a  |  A → ε',
    ruleExplanation:
      'Sisi kiri berupa satu variabel tunggal, sedangkan sisi kanan paling banyak memuat satu terminal diikuti satu variabel (Right-Linear atau Left-Linear).',
    automaton: 'Finite Automaton (DFA / NFA)',
    memoryModel: 'Tanpa memori bantu (hanya state berhingga O(1))',
    sampleLanguage: 'L = { aⁿ bᵐ | n, m ≥ 0 }',
    samplePractical: 'Pencocokan pola Regular Expression, tokenisasi identifier & literal angka.',
    relationNote:
      'Subkelas paling ketat: seluruh Regular Language pasti merupakan Context-Free Language (ℒ₃ ⊂ ℒ₂), namun tidak mampu menghitung pasangan bersarang aⁿbⁿ.',
  },
  {
    id: 'type-2',
    badge: 'TYPE-2 • FOKUS UTAMA',
    name: 'Context-Free Grammar (CFG)',
    languageClass: 'Context-Free Language (ℒ₂)',
    ruleConstraint: 'A → α   dengan A ∈ V, α ∈ (V ∪ Σ)*',
    ruleExplanation:
      'Sisi kiri wajib berupa tepat satu variabel A tanpa simbol pengapit kiri/kanan. Variabel A bebas disubstitusi menjadi untai α dalam konteks apa pun.',
    automaton: 'Pushdown Automaton (PDA)',
    memoryModel: '1 buah memori LIFO Stack berkapasitas tak terbatas',
    sampleLanguage: 'L = { aⁿ bⁿ | n ≥ 1 }, kurung seimbang ((()))',
    samplePractical: 'Sintaks ekspresi aritmetika, struktur blok kode pemrograman, JSON, dan HTML.',
    relationNote:
      'Lebih ekspresif secara ketat daripada Type-3 (ℒ₃ ⊂ ℒ₂) dan menjadi himpunan bagian sejati dari Type-1 & Type-0 (ℒ₂ ⊂ ℒ₁ ⊂ ℒ₀).',
    isPrimaryFocus: true,
  },
  {
    id: 'type-1',
    badge: 'TYPE-1',
    name: 'Context-Sensitive Grammar (CSG)',
    languageClass: 'Context-Sensitive Language (ℒ₁)',
    ruleConstraint: 'αAβ → αγβ   dengan |γ| ≥ 1 (non-contracting)',
    ruleExplanation:
      'Variabel A hanya boleh diturunkan menjadi γ apabila diapit oleh konteks kiri α dan konteks kanan β; panjang untai hasil tidak boleh menyusut.',
    automaton: 'Linear Bounded Automaton (LBA)',
    memoryModel: 'Pita baca-tulis terbatas secara linear sebanding panjang input O(n)',
    sampleLanguage: 'L = { aⁿ bⁿ cⁿ | n ≥ 1 }, { ww | w ∈ {a,b}* }',
    samplePractical: 'Pemeriksaan kesesuaian tiga pencacah paralel dan analisis ketergantungan konteks.',
    relationNote:
      'Mencakup seluruh CFL (ℒ₂ ⊂ ℒ₁), mampu menangani pencocokan tiga simbol simultan aⁿbⁿcⁿ yang mustahil ditangani satu Stack PDA.',
  },
  {
    id: 'type-0',
    badge: 'TYPE-0',
    name: 'Unrestricted Grammar',
    languageClass: 'Recursively Enumerable Language (ℒ₀)',
    ruleConstraint: 'α → β   dengan α ∈ (V ∪ Σ)* V (V ∪ Σ)*, β ∈ (V ∪ Σ)*',
    ruleExplanation:
      'Tidak ada batasan bentuk maupun panjang pada α dan β selain kewajiban bahwa sisi kiri α memuat minimal satu simbol variabel.',
    automaton: 'Turing Machine (TM)',
    memoryModel: 'Pita baca-tulis dua arah dengan panjang tak terbatas',
    sampleLanguage: 'Seluruh bahasa yang dapat dikenali algoritma komputasi umum',
    samplePractical: 'Model universal komputasi algoritmik dan fungsi yang dapat dihitung.',
    relationNote:
      'Kelas paling luas di puncak Hierarki Chomsky: ℒ₃ ⊂ ℒ₂ ⊂ ℒ₁ ⊂ ℒ₀.',
  },
];

export const ChomskyExplorer: React.FC = () => {
  const [selectedId, setSelectedId] = useState<ChomskyLevel['id']>('type-2');
  const activeLevel =
    CHOMSKY_LEVELS.find((lvl) => lvl.id === selectedId) ?? CHOMSKY_LEVELS[1];

  return (
    <div
      id="sim-chomsky"
      className="editorial-card p-5 sm:p-7 scroll-mt-24"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-blush-border">
        <div className="flex items-center gap-2">
          <span className="meta-tag bg-blush border border-blush-border px-2.5 py-1 rounded-full">
            VISUALIZER INTERAKTIF 01
          </span>
          <span className="meta-tag">KLASIFIKASI CHOMSKY</span>
        </div>
        <span className="font-mono text-xs font-semibold text-rose-dusty bg-blush border border-blush-border px-2.5 py-1 rounded-md">
          ℒ₃ ⊂ ℒ₂ ⊂ ℒ₁ ⊂ ℒ₀
        </span>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal flex items-center gap-2">
          <Layers className="w-5 h-5 text-rose-dusty shrink-0" />
          <span>Chomsky Hierarchy Explorer</span>
        </h3>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Pilih Kelas Chomsky">
          {CHOMSKY_LEVELS.map((lvl) => {
            const isSelected = lvl.id === selectedId;
            return (
              <button
                key={lvl.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(lvl.id)}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold border transition-all ${
                  isSelected
                    ? 'bg-rose-dusty text-white border-rose-dusty shadow-sm'
                    : lvl.isPrimaryFocus
                    ? 'bg-blush text-rose-dusty border-rose-soft hover:border-rose-dusty'
                    : 'bg-white text-charcoal border-blush-border hover:bg-blush'
                }`}
              >
                {lvl.id.toUpperCase()}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Nested Concentric SVG Diagram */}
        <div className="lg:col-span-5 bg-alabaster border border-blush-border rounded-xl p-4 flex flex-col items-center">
          <svg
            viewBox="0 0 360 310"
            className="w-full max-w-[350px] h-auto select-none"
            role="img"
            aria-label="Diagram Himpunan Bersarang Hierarki Chomsky"
          >
            {/* Type-0 Outer Ellipse */}
            <g
              onClick={() => setSelectedId('type-0')}
              className="cursor-pointer transition-all"
            >
              <rect
                x="12"
                y="12"
                width="336"
                height="286"
                rx="28"
                fill={selectedId === 'type-0' ? '#FDF2F5' : '#FFFFFF'}
                stroke={selectedId === 'type-0' ? '#BE4B6E' : '#EAD6DC'}
                strokeWidth={selectedId === 'type-0' ? '3' : '1.75'}
              />
              <text
                x="180"
                y="37"
                textAnchor="middle"
                className="font-mono text-[11px] font-semibold"
                fill={selectedId === 'type-0' ? '#BE4B6E' : '#1E1A1B'}
              >
                TYPE-0 • Unrestricted (Turing Machine)
              </text>
            </g>

            {/* Type-1 */}
            <g
              onClick={() => setSelectedId('type-1')}
              className="cursor-pointer transition-all"
            >
              <rect
                x="34"
                y="56"
                width="292"
                height="226"
                rx="24"
                fill={selectedId === 'type-1' ? '#FDF2F5' : '#FAF7F8'}
                stroke={selectedId === 'type-1' ? '#BE4B6E' : '#EAD6DC'}
                strokeWidth={selectedId === 'type-1' ? '3' : '1.75'}
              />
              <text
                x="180"
                y="81"
                textAnchor="middle"
                className="font-mono text-[11px] font-semibold"
                fill={selectedId === 'type-1' ? '#BE4B6E' : '#1E1A1B'}
              >
                TYPE-1 • Context-Sensitive (LBA)
              </text>
            </g>

            {/* Type-2 Highlighted Ring */}
            <g
              onClick={() => setSelectedId('type-2')}
              className="cursor-pointer transition-all"
            >
              <rect
                x="56"
                y="102"
                width="248"
                height="164"
                rx="20"
                fill={selectedId === 'type-2' ? '#FBE5EC' : '#FDF2F5'}
                stroke="#BE4B6E"
                strokeWidth={selectedId === 'type-2' ? '3.25' : '2'}
                strokeDasharray={selectedId === 'type-2' ? 'none' : '5 3'}
              />
              <text
                x="180"
                y="128"
                textAnchor="middle"
                className="font-mono text-[11.5px] font-bold"
                fill="#BE4B6E"
              >
                ★ TYPE-2 • Context-Free (CFG / PDA)
              </text>
              <text
                x="180"
                y="145"
                textAnchor="middle"
                className="font-mono text-[10.5px]"
                fill="#1E1A1B"
              >
                aⁿbⁿ • ((())) • Parse Tree
              </text>
            </g>

            {/* Type-3 Inner Core */}
            <g
              onClick={() => setSelectedId('type-3')}
              className="cursor-pointer transition-all"
            >
              <rect
                x="86"
                y="164"
                width="188"
                height="86"
                rx="16"
                fill={selectedId === 'type-3' ? '#BE4B6E' : '#FFFFFF'}
                stroke={selectedId === 'type-3' ? '#BE4B6E' : '#D97793'}
                strokeWidth="2.25"
              />
              <text
                x="180"
                y="198"
                textAnchor="middle"
                className="font-mono text-[11px] font-semibold"
                fill={selectedId === 'type-3' ? '#FFFFFF' : '#1E1A1B'}
              >
                TYPE-3 • Regular
              </text>
              <text
                x="180"
                y="218"
                textAnchor="middle"
                className="font-mono text-[10px]"
                fill={selectedId === 'type-3' ? '#FDF2F5' : '#2A2426'}
              >
                DFA / NFA • Regex • aⁿbᵐ
              </text>
            </g>
          </svg>

          <p className="mt-2 text-xs font-medium text-charcoal text-center">
            Klik lapisan himpunan di atas untuk membandingkan batasan produksi dan model memori.
          </p>
        </div>

        {/* Stepped Details Card */}
        <div className="lg:col-span-7 flex flex-col gap-3.5">
          <div
            className={`rounded-xl p-4 sm:p-5 border ${
              activeLevel.isPrimaryFocus
                ? 'bg-blush border-rose-dusty/50'
                : 'bg-alabaster border-blush-border'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="meta-tag bg-white border border-blush-border px-2.5 py-0.5 rounded-full">
                {activeLevel.badge}
              </span>
              <span className="font-mono text-xs font-semibold text-rose-dusty">
                {activeLevel.languageClass}
              </span>
            </div>

            <h4 className="font-serif text-2xl font-semibold text-charcoal mt-2">
              {activeLevel.name}
            </h4>

            <p className="mt-2 text-sm sm:text-base text-charcoal-body leading-relaxed">
              {activeLevel.ruleExplanation}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-white border border-blush-border rounded-xl p-3.5">
              <span className="meta-tag">SYARAT ATURAN PRODUKSI</span>
              <p className="font-mono text-sm font-semibold text-rose-dusty mt-1.5 break-words">
                {activeLevel.ruleConstraint}
              </p>
            </div>

            <div className="bg-white border border-blush-border rounded-xl p-3.5">
              <span className="meta-tag">MESIN PENGENAL &amp; MEMORI</span>
              <p className="text-sm font-semibold text-charcoal mt-1.5">
                {activeLevel.automaton}
              </p>
              <p className="text-xs sm:text-sm text-charcoal-body leading-relaxed mt-0.5">
                {activeLevel.memoryModel}
              </p>
            </div>

            <div className="bg-white border border-blush-border rounded-xl p-3.5">
              <span className="meta-tag">CONTOH BAHASA FORMAL</span>
              <p className="font-mono text-sm font-semibold text-charcoal mt-1.5">
                {activeLevel.sampleLanguage}
              </p>
              <p className="text-xs sm:text-sm text-charcoal-body leading-relaxed mt-1">
                {activeLevel.samplePractical}
              </p>
            </div>

            <div className="bg-white border border-blush-border rounded-xl p-3.5">
              <span className="meta-tag">POSISI DALAM HIERARKI</span>
              <p className="text-xs sm:text-sm text-charcoal-body leading-relaxed mt-1.5 flex items-start gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-rose-dusty shrink-0 mt-0.5" />
                <span>{activeLevel.relationNote}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
