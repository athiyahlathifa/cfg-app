import React from 'react';
import { Code2, Check, X, ArrowUpRight } from 'lucide-react';

interface CfgExampleItem {
  tag: string;
  title: string;
  formalSet: string;
  variables: string;
  terminals: string;
  productions: string[];
  explanation: string;
  acceptedSamples: string[];
  rejectedSamples: string[];
  simulatorPreset?: { input: string; mode: 'anbn' | 'parens'; label: string };
}

const EXAMPLES: CfgExampleItem[] = [
  {
    tag: 'CONTOH 01',
    title: 'Bahasa Pencacahan Simetris aⁿbⁿ',
    formalSet: 'L₁ = { aⁿ bⁿ | n ≥ 1 }',
    variables: 'V = { S }',
    terminals: 'Σ = { a, b }',
    productions: ['S → aSb', 'S → ab'],
    explanation:
      ' Setiap penerapan aturan rekursif S → aSb menambahkan tepat satu simbol a di sisi kiri dan satu simbol b di sisi kanan secara serentak, menjamin kesamaan jumlah kedua simbol.',
    acceptedSamples: ['ab', 'aabb', 'aaabbb'],
    rejectedSamples: ['a', 'aab', 'abba'],
    simulatorPreset: { input: 'aaabbb', mode: 'anbn', label: 'Simulasikan aaabbb di PDA' },
  },
  {
    tag: 'CONTOH 02',
    title: 'Bahasa Palindrom (Cerminan Simetris)',
    formalSet: 'L₂ = { w ∈ {a, b}* | w = wᴿ }',
    variables: 'V = { S }',
    terminals: 'Σ = { a, b }',
    productions: ['S → aSa | bSb', 'S → a | b | ε'],
    explanation:
      'Palindrom tumbuh dari pusat ke arah luar dengan mengapit variabel S menggunakan simbol terminal identik di ujung kiri dan kanan, baik untuk panjang genap maupun ganjil.',
    acceptedSamples: ['aba', 'abba', 'baab'],
    rejectedSamples: ['ab', 'aab', 'abaa'],
  },
  {
    tag: 'CONTOH 03',
    title: 'Sintaks Ekspresi Matematika Tak-Ambigu',
    formalSet: 'L₃ = Ekspresi Aritmetika dengan Presedensi (* > +)',
    variables: 'V = { E, T, F }',
    terminals: 'Σ = { +, *, (, ), id }',
    productions: ['E → E + T | T', 'T → T * F | F', 'F → (E) | id'],
    explanation:
      'Pemisahan tingkat variabel menjadi Expression (E), Term (T), dan Factor (F) menghilangkan ambiguitas dan memaksa perkalian serta tanda kurung dievaluasi lebih dalam pada Parse Tree.',
    acceptedSamples: ['id + id * id', '(id + id) * id'],
    rejectedSamples: ['id + * id', '(id + id'],
  },
  {
    tag: 'CONTOH 04',
    title: 'Struktur Blok Kode & Tag HTML Bersarang',
    formalSet: 'L₄ = Dokumen Markup & Blok Kurung Kurawal Bersarang',
    variables: 'V = { H, B }',
    terminals: 'Σ = { <div>, </div>, <p>, </p>, teks }',
    productions: [
      'H → <div> H </div> | H H',
      'H → <p> teks </p> | ε',
    ],
    explanation:
      'Setiap tag pembuka <div> wajib dipasangkan oleh tag penutup </div> dalam urutan LIFO sebelum elemen induknya ditutup, mencegah tumpang-tindih silang (mis-nested tags).',
    acceptedSamples: ['<div><p>teks</p></div>', '<div><div></div></div>'],
    rejectedSamples: ['<div><p>teks</div></p>', '<div><p>teks</p>'],
    simulatorPreset: { input: '((()))', mode: 'parens', label: 'Uji Struktur Bersarang di PDA' },
  },
];

export const CfgExamplesSection: React.FC<{
  onTestInPda?: (input: string, mode: 'anbn' | 'parens') => void;
}> = ({ onTestInPda }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {EXAMPLES.map((ex) => (
          <article
            key={ex.tag}
            className="editorial-card p-5 sm:p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="meta-tag bg-blush border border-blush-border px-2.5 py-0.5 rounded-full">
                  {ex.tag}
                </span>
                <span className="font-mono text-xs font-semibold text-rose-dusty">
                  {ex.formalSet}
                </span>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal mt-3 flex items-center gap-2">
                <Code2 className="w-5 h-5 text-rose-dusty shrink-0" />
                <span>{ex.title}</span>
              </h3>

              <p className="mt-2.5 text-sm sm:text-base text-charcoal-body leading-relaxed">
                {ex.explanation}
              </p>

              {/* Formal Rule Box */}
              <div className="mt-4 bg-alabaster border border-blush-border rounded-xl p-3.5">
                <div className="flex flex-wrap items-center gap-3 pb-2 mb-2 border-b border-blush-border font-mono text-xs text-charcoal">
                  <span>{ex.variables}</span>
                  <span>•</span>
                  <span>{ex.terminals}</span>
                </div>
                <div className="space-y-1 font-mono text-xs sm:text-sm font-semibold text-rose-dusty">
                  {ex.productions.map((rule) => (
                    <div key={rule}>{rule}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* Accepted / Rejected Table */}
            <div className="mt-4 pt-3.5 border-t border-blush-border space-y-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-900 bg-emerald-100 border border-emerald-300 px-2 py-0.5 rounded-md mr-1">
                  <Check className="w-3.5 h-3.5" />
                  Accepted
                </span>
                {ex.acceptedSamples.map((s) => (
                  <code
                    key={s}
                    className="font-mono text-xs bg-alabaster border border-blush-border text-charcoal px-2 py-0.5 rounded"
                  >
                    {s}
                  </code>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-900 bg-rose-100 border border-rose-300 px-2 py-0.5 rounded-md mr-1">
                    <X className="w-3.5 h-3.5" />
                    Rejected
                  </span>
                  {ex.rejectedSamples.map((s) => (
                    <code
                      key={s}
                      className="font-mono text-xs bg-alabaster border border-blush-border text-charcoal px-2 py-0.5 rounded"
                    >
                      {s}
                    </code>
                  ))}
                </div>

                {ex.simulatorPreset && onTestInPda && (
                  <button
                    type="button"
                    onClick={() =>
                      onTestInPda(ex.simulatorPreset!.input, ex.simulatorPreset!.mode)
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-rose-dusty hover:text-charcoal underline underline-offset-4"
                  >
                    <span>{ex.simulatorPreset.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Ringkasan Tabel Perbandingan 4 Contoh CFG */}
      <div className="editorial-card p-5 sm:p-6 overflow-x-auto">
        <span className="meta-tag">TABEL RINGKASAN KARAKTERISTIK BAHASA BEBAS KONTEKS</span>
        <table className="w-full mt-3 text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="border-b-2 border-blush-border text-charcoal font-semibold bg-alabaster">
              <th className="py-2.5 px-3">Bahasa / Kasus</th>
              <th className="py-2.5 px-3">Inti Produksi CFG</th>
              <th className="py-2.5 px-3">Sifat Otomata Pengenal</th>
              <th className="py-2.5 px-3">Dapatkah Dikenali DFA?</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-blush-border text-charcoal-body">
            <tr>
              <td className="py-2.5 px-3 font-semibold text-charcoal">Pencacahan aⁿbⁿ</td>
              <td className="py-2.5 px-3 font-mono text-rose-dusty">S → aSb | ab</td>
              <td className="py-2.5 px-3">Deterministic PDA (DPDA)</td>
              <td className="py-2.5 px-3 font-semibold text-rose-800">Tidak (butuh Stack)</td>
            </tr>
            <tr>
              <td className="py-2.5 px-3 font-semibold text-charcoal">Palindrom Umum w = wᴿ</td>
              <td className="py-2.5 px-3 font-mono text-rose-dusty">S → aSa | bSb | a | b | ε</td>
              <td className="py-2.5 px-3">Nondeterministic PDA (menebak titik tengah)</td>
              <td className="py-2.5 px-3 font-semibold text-rose-800">Tidak (butuh Stack)</td>
            </tr>
            <tr>
              <td className="py-2.5 px-3 font-semibold text-charcoal">Ekspresi Matematika</td>
              <td className="py-2.5 px-3 font-mono text-rose-dusty">E → E+T | T, T → T*F | F</td>
              <td className="py-2.5 px-3">DPDA / LR(1) &amp; LL(1) Parser</td>
              <td className="py-2.5 px-3 font-semibold text-rose-800">
                Tidak (kurung bersarang)
              </td>
            </tr>
            <tr>
              <td className="py-2.5 px-3 font-semibold text-charcoal">Blok Kode &amp; Tag HTML</td>
              <td className="py-2.5 px-3 font-mono text-rose-dusty">
                H → &lt;div&gt;H&lt;/div&gt; | HH | ε
              </td>
              <td className="py-2.5 px-3">DPDA (Stack menyimpan tag terbuka)</td>
              <td className="py-2.5 px-3 font-semibold text-rose-800">
                Tidak (kedalaman pohon DOM)
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
