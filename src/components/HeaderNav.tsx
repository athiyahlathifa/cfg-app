import React, { useState } from 'react';
import { BookOpen, Cpu, FlaskConical, Layers, Sparkles, ChevronDown } from 'lucide-react';

interface HeaderNavProps {
  labFocusMode: boolean;
  onToggleLabFocus: () => void;
}

const NAV_ITEMS = [
  { label: 'Bagian 1: CFG & CFL', href: '#bagian-1' },
  { label: 'Mesin Logic (PDA)', href: '#mesin-pda' },
  { label: 'Contoh & Simulasi', href: '#contoh-simulasi' },
  { label: 'Bagian 2: Pemanfaatan', href: '#bagian-2' },
];

const SIMULATOR_JUMPS = [
  { id: 'sim-chomsky', tag: 'SIM 01', label: 'Hierarki Chomsky (Type-0 s.d. Type-3)' },
  { id: 'sim-comparator', tag: 'SIM 02', label: 'Komparator Regular vs CFG' },
  { id: 'sim-derivation', tag: 'SIM 03', label: 'Derivasi & SVG Parse Tree Stepper' },
  { id: 'sim-pda', tag: 'SIM 04', label: 'Simulator Stack & State PDA' },
];

export const HeaderNav: React.FC<HeaderNavProps> = ({
  labFocusMode,
  onToggleLabFocus,
}) => {
  const [simMenuOpen, setSimMenuOpen] = useState(false);

  const jumpToSimulator = (targetId: string) => {
    setSimMenuOpen(false);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-alabaster/95 backdrop-blur-md border-b border-blush-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 group focus:outline-none"
          >
            <span className="w-8 h-8 rounded-lg bg-rose-dusty text-white flex items-center justify-center font-serif font-semibold text-base shadow-sm">
              G
            </span>
            <span className="font-serif font-semibold text-charcoal text-base sm:text-lg tracking-tight group-hover:text-rose-dusty transition-colors">
              Teori Bahasa &amp; Otomata
            </span>
          </a>

          <nav
            aria-label="Navigasi Bagian"
            className="flex flex-wrap items-center gap-1.5 sm:gap-2"
          >
            {!labFocusMode &&
              NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium text-charcoal bg-white border border-blush-border hover:bg-blush hover:border-rose-soft hover:text-rose-dusty transition-all"
                >
                  {item.label}
                </a>
              ))}

            <div className="relative">
              <button
                type="button"
                onClick={() => setSimMenuOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-rose-dusty text-white hover:bg-charcoal transition-colors shadow-sm"
              >
                <FlaskConical className="w-3.5 h-3.5" />
                <span>Lompat Simulator</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    simMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {simMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white border border-blush-border rounded-xl shadow-editorial p-2 z-50">
                  {SIMULATOR_JUMPS.map((sim) => (
                    <button
                      key={sim.id}
                      type="button"
                      onClick={() => jumpToSimulator(sim.id)}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-blush transition-colors flex items-center gap-2.5"
                    >
                      <span className="meta-tag bg-blush border border-blush-border px-1.5 py-0.5 rounded">
                        {sim.tag}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-charcoal">
                        {sim.label}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onToggleLabFocus}
              aria-pressed={labFocusMode}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
                labFocusMode
                  ? 'bg-charcoal text-white border-charcoal'
                  : 'bg-blush text-rose-dusty border-rose-soft/60 hover:border-rose-dusty'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{labFocusMode ? 'Tampilkan Artikel Penuh' : 'Mode Fokus Simulator'}</span>
            </button>
          </nav>
        </div>
      </header>

      <section
        id="top"
        className="border-b border-blush-border bg-gradient-to-b from-blush/70 via-alabaster to-alabaster"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 sm:pt-16 sm:pb-14">
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="meta-tag bg-white border border-blush-border px-2.5 py-1 rounded-full">
              KAJIAN AKADEMIK INTERAKTIF
            </span>
            <span className="meta-tag bg-blush border border-blush-border px-2.5 py-1 rounded-full">
              CHOMSKY TYPE-2
            </span>
            <span className="meta-tag bg-white border border-blush-border px-2.5 py-1 rounded-full">
              PUSHDOWN AUTOMATON
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] font-semibold text-charcoal leading-[1.14] tracking-tight max-w-4xl">
            Context-Free Grammar &amp; Pemanfaatan Teori Otomata
          </h1>

          <p className="mt-6 text-base sm:text-lg text-charcoal-body leading-relaxed max-w-3xl">
            Eksplorasi komprehensif mengenai bagaimana{' '}
            <strong className="font-semibold text-charcoal">Context-Free Grammar (CFG)</strong>{' '}
            mendefinisikan struktur rekursif dan bersarang pada{' '}
            <strong className="font-semibold text-charcoal">Context-Free Language (CFL)</strong>,
            bagaimana mesin{' '}
            <strong className="font-semibold text-charcoal">Pushdown Automaton (PDA)</strong>{' '}
            mengenalinya menggunakan memori <span className="formula-pill">LIFO Stack</span>, serta
            penerapannya dalam arsitektur <em>compiler</em>, pemrosesan bahasa alami, validasi
            dokumen terstruktur, dan verifikasi sistem rekayasa perangkat lunak.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="bg-white border border-blush-border rounded-xl px-4 py-3.5 flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-blush border border-blush-border flex items-center justify-center text-rose-dusty shrink-0 mt-0.5">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <span className="meta-tag">TUPEL FORMAL CFG</span>
                <p className="font-mono text-sm font-semibold text-charcoal mt-0.5">
                  G = (V, Σ, R, S)
                </p>
                <p className="text-sm text-charcoal-body leading-relaxed mt-1">
                  Setiap produksi berbentuk <span className="font-mono">A → α</span> tanpa syarat
                  konteks pengapit.
                </p>
              </div>
            </div>

            <div className="bg-white border border-blush-border rounded-xl px-4 py-3.5 flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-blush border border-blush-border flex items-center justify-center text-rose-dusty shrink-0 mt-0.5">
                <Cpu className="w-4 h-4" />
              </div>
              <div>
                <span className="meta-tag">MESIN PENGENAL</span>
                <p className="font-mono text-sm font-semibold text-charcoal mt-0.5">
                  M = (Q, Σ, Γ, δ, q₀, Z₀, F)
                </p>
                <p className="text-sm text-charcoal-body leading-relaxed mt-1">
                  <em>Pushdown Automaton</em> dengan mekanisme <em>read-pop-push</em> pada Stack.
                </p>
              </div>
            </div>

            <div className="bg-white border border-blush-border rounded-xl px-4 py-3.5 flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-blush border border-blush-border flex items-center justify-center text-rose-dusty shrink-0 mt-0.5">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <span className="meta-tag">LABORATORIUM INTERAKTIF</span>
                <p className="font-mono text-sm font-semibold text-charcoal mt-0.5">
                  4 Simulator Langsung
                </p>
                <p className="text-sm text-charcoal-body leading-relaxed mt-1">
                  Uji Hierarki Chomsky, batas DFA vs CFG, <em>Parse Tree</em>, dan <em>Stack</em>{' '}
                  PDA.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
