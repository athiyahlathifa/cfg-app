import { useState } from 'react';
import { HeaderNav } from './components/HeaderNav';
import { ChomskyExplorer } from './components/ChomskyExplorer';
import { RegularVsCfgComparator } from './components/RegularVsCfgComparator';
import { DerivationParseTreeStepper } from './components/DerivationParseTreeStepper';
import { PdaStackSimulator } from './components/PdaStackSimulator';
import { CfgExamplesSection } from './components/CfgExamplesSection';
import { ApplicationsSection } from './components/ApplicationsSection';

export function App() {
  const [labFocusMode, setLabFocusMode] = useState(false);
  const [pdaSample, setPdaSample] = useState<{
    input: string;
    mode: 'anbn' | 'parens';
    nonce: number;
  } | null>(null);

  const handleTestInPda = (input: string, mode: 'anbn' | 'parens') => {
    setPdaSample({ input, mode, nonce: Date.now() });
    const el = document.getElementById('sim-pda');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-alabaster text-charcoal-body">
      <HeaderNav
        labFocusMode={labFocusMode}
        onToggleLabFocus={() => setLabFocusMode((prev) => !prev)}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-20">
        {labFocusMode && (
          <div className="bg-blush border border-rose-soft rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm sm:text-base font-medium text-charcoal">
              <strong className="font-semibold text-rose-dusty">Mode Fokus Simulator Aktif:</strong>{' '}
              Menampilkan keempat simulator interaktif secara berurutan untuk eksperimen langsung.
            </div>
            <button
              type="button"
              onClick={() => setLabFocusMode(false)}
              className="px-3.5 py-1.5 rounded-lg bg-rose-dusty text-white text-xs sm:text-sm font-semibold hover:bg-charcoal transition-colors"
            >
              Tampilkan Penjelasan Akademik Lengkap
            </button>
          </div>
        )}

        {/* ================================================================
            BAGIAN 1: CONTEXT-FREE GRAMMAR (CFG) & CONTEXT-FREE LANGUAGE (CFL)
           ================================================================ */}
        <section id="bagian-1" className="scroll-mt-24 space-y-14">
          {!labFocusMode && (
            <div className="border-b border-blush-border pb-6">
              <span className="meta-tag bg-blush border border-blush-border px-2.5 py-1 rounded-full">
                BAGIAN 01
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mt-3 tracking-tight">
                Context-Free Grammar (CFG) &amp; Context-Free Language (CFL)
              </h2>
            </div>
          )}

          {/* 1.1 WHAT — Definisi Formal & Klasifikasi Chomsky */}
          <div className="space-y-7">
            {!labFocusMode && (
              <div className="editorial-card p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="meta-tag bg-alabaster border border-blush-border px-2.5 py-0.5 rounded-full">
                    01 • WHAT
                  </span>
                  <span className="meta-tag">DEFINISI FORMAL &amp; HIERARKI CHOMSKY</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
                  Definisi Formal CFG &amp; Posisi Type-2 dalam Klasifikasi Chomsky
                </h3>

                <p className="text-base text-charcoal-body leading-relaxed">
                  Secara matematis, sebuah{' '}
                  <strong className="font-semibold text-charcoal">
                    Context-Free Grammar (CFG)
                  </strong>{' '}
                  didefinisikan sebagai 4-tupel{' '}
                  <span className="formula-pill">G = (V, Σ, R, S)</span>, dengan setiap komponen
                  memiliki peran formal berikut:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="bg-alabaster border border-blush-border rounded-xl p-4">
                    <span className="font-mono text-sm font-bold text-rose-dusty">
                      V (Variables / Non-Terminals)
                    </span>
                    <p className="text-sm text-charcoal-body leading-relaxed mt-1">
                      Himpunan berhingga simbol variabel sintaksis yang masih dapat diturunkan lebih
                      lanjut menjadi untai simbol lain.
                    </p>
                  </div>

                  <div className="bg-alabaster border border-blush-border rounded-xl p-4">
                    <span className="font-mono text-sm font-bold text-rose-dusty">
                      Σ (Terminals)
                    </span>
                    <p className="text-sm text-charcoal-body leading-relaxed mt-1">
                      Himpunan berhingga alfabet simbol akhir penyusun untai bahasa yang saling
                      lepas dari variabel (<span className="font-mono">V ∩ Σ = ∅</span>).
                    </p>
                  </div>

                  <div className="bg-alabaster border border-blush-border rounded-xl p-4">
                    <span className="font-mono text-sm font-bold text-rose-dusty">
                      R (Production Rules): A → α
                    </span>
                    <p className="text-sm text-charcoal-body leading-relaxed mt-1">
                      Himpunan berhingga aturan produksi dengan sisi kiri{' '}
                      <strong className="font-semibold text-charcoal">
                        wajib berupa satu variabel tunggal
                      </strong>{' '}
                      <span className="font-mono">A ∈ V</span> dan sisi kanan{' '}
                      <span className="font-mono">α ∈ (V ∪ Σ)*</span>.
                    </p>
                  </div>

                  <div className="bg-alabaster border border-blush-border rounded-xl p-4">
                    <span className="font-mono text-sm font-bold text-rose-dusty">
                      S ∈ V (Start Symbol)
                    </span>
                    <p className="text-sm text-charcoal-body leading-relaxed mt-1">
                      Variabel awal tempat seluruh proses penurunan untai dimulai hingga
                      menghasilkan kalimat di dalam bahasa.
                    </p>
                  </div>
                </div>

                <p className="text-base text-charcoal-body leading-relaxed">
                  Bahasa yang dibangkitkan oleh suatu CFG <span className="font-mono">G</span>{' '}
                  disebut{' '}
                  <strong className="font-semibold text-charcoal">
                    Context-Free Language (CFL)
                  </strong>
                  , yaitu himpunan seluruh untai terminal yang dapat diturunkan dari simbol awal{' '}
                  <span className="font-mono">S</span>:{' '}
                  <span className="formula-pill">L(G) = {'{ w ∈ Σ* | S ⇒* w }'}</span>. Istilah{' '}
                  <em>context-free</em> (bebas konteks) merujuk pada fakta bahwa variabel{' '}
                  <span className="font-mono">A</span> selalu dapat digantikan oleh{' '}
                  <span className="font-mono">α</span> kapan saja tanpa bergantung pada simbol apa
                  yang mengapit <span className="font-mono">A</span> di sebelah kiri maupun
                  kanannya.
                </p>

                <div className="bg-blush border border-rose-soft/70 rounded-xl p-4 sm:p-5">
                  <p className="text-sm sm:text-base text-charcoal-body leading-relaxed">
                    <strong className="font-semibold text-charcoal">
                      Kedudukan pada Hierarki Chomsky (Type-2):
                    </strong>{' '}
                    CFG menempati tingkat <strong className="text-rose-dusty">Type-2</strong>. Kelas
                    ini secara ketat lebih ekspresif dibandingkan{' '}
                    <strong className="text-charcoal">Type-3 (Regular Grammar)</strong> karena setiap
                    aturan linear reguler (<span className="font-mono">A → aB | a</span>) otomatis
                    memenuhi bentuk <span className="font-mono">A → α</span>, tetapi tidak
                    sebaliknya. Di sisi lain, CFL merupakan himpunan bagian sejati dari{' '}
                    <strong className="text-charcoal">Type-1 (Context-Sensitive Grammar)</strong>{' '}
                    dan <strong className="text-charcoal">Type-0 (Unrestricted Grammar)</strong>,
                    membentuk inklusi murni{' '}
                    <span className="font-mono font-semibold text-rose-dusty">
                      ℒ₃ ⊂ ℒ₂ ⊂ ℒ₁ ⊂ ℒ₀
                    </span>
                    .
                  </p>
                </div>
              </div>
            )}

            <ChomskyExplorer />
          </div>

          {/* 1.2 WHY — Mengapa CFG Dibutuhkan? */}
          <div className="space-y-7">
            {!labFocusMode && (
              <div className="editorial-card p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="meta-tag bg-alabaster border border-blush-border px-2.5 py-0.5 rounded-full">
                    02 • WHY
                  </span>
                  <span className="meta-tag">BATAS REGULAR GRAMMAR &amp; KEBUTUHAN SINTAKS</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
                  Mengapa CFG Dibutuhkan Ketika Finite Automaton Gagal?
                </h3>

                <p className="text-base text-charcoal-body leading-relaxed">
                  <em>Regular Grammar</em> dan <em>Finite Automaton</em> (DFA/NFA) sangat cepat
                  untuk mengenali pola leksikal datar, namun gagal total saat berhadapan dengan{' '}
                  <strong className="font-semibold text-charcoal">
                    pencacahan berpasangan tak terbatas
                  </strong>{' '}
                  seperti <span className="formula-pill">L = {'{ aⁿbⁿ | n ≥ 1 }'}</span> maupun{' '}
                  <strong className="font-semibold text-charcoal">struktur bersarang</strong> seperti
                  tanda kurung seimbang <span className="formula-pill">((()))</span>. Penyebab
                  utamanya adalah ketiadaan memori tambahan (<em>zero auxiliary memory</em>): DFA
                  hanya mengandalkan sejumlah berhingga <em>state</em>{' '}
                  <span className="font-mono">k = |Q|</span>. Berdasarkan{' '}
                  <em>Pigeonhole Principle</em> dan <em>Pumping Lemma</em>, begitu untai masukan
                  memuat kemunculan <span className="font-mono">aⁿ</span> dengan{' '}
                  <span className="font-mono">n &gt; k</span>, mesin pasti berputar pada suatu siklus{' '}
                  <em>state</em> dan kehilangan hitungan eksak nilai{' '}
                  <span className="font-mono">n</span>.
                </p>

                <p className="text-base text-charcoal-body leading-relaxed">
                  Bahasa pemrograman modern penuh dengan struktur bersarang rekursif: ekspresi di
                  dalam tanda kurung <span className="font-mono">(a * (b + c))</span>, blok
                  percabangan <span className="font-mono">if (...) {'{ while (...) { ... } }'}</span>
                  , hingga elemen HTML/JSON berlapis. CFG menyelesaikan persoalan ini secara elegan
                  melalui produksi rekursif terpusat seperti{' '}
                  <span className="formula-pill">S → aSb | ab</span> dan{' '}
                  <span className="formula-pill">S → (S) | SS | ()</span>.
                </p>
              </div>
            )}

            <RegularVsCfgComparator />
          </div>

          {/* 1.3 HOW — Cara Kerja Derivasi & Parse Tree */}
          <div className="space-y-7">
            {!labFocusMode && (
              <div className="editorial-card p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="meta-tag bg-alabaster border border-blush-border px-2.5 py-0.5 rounded-full">
                    03 • HOW
                  </span>
                  <span className="meta-tag">DERIVASI, PARSE TREE &amp; AMBIGUITAS</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
                  Cara Kerja Derivasi Untai &amp; Konstruksi Parse Tree
                </h3>

                <p className="text-base text-charcoal-body leading-relaxed">
                  <strong className="font-semibold text-charcoal">Derivasi (Penurunan)</strong>{' '}
                  adalah urutan substitusi beruntun yang mengganti sebuah variabel dengan sisi kanan
                  aturan produksinya, dimulai dari simbol awal <span className="font-mono">S</span>{' '}
                  hingga tersisa untai yang seluruhnya terdiri atas simbol terminal. Terdapat dua
                  strategi penurunan kanonik yang menghasilkan pohon struktur yang sama:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-alabaster border border-blush-border rounded-xl p-4">
                    <span className="font-mono text-sm font-bold text-rose-dusty">
                      Leftmost Derivation (⇒lm)
                    </span>
                    <p className="text-sm text-charcoal-body leading-relaxed mt-1.5">
                      Pada setiap langkah penurunan, mesin selalu memilih dan mengekspansi{' '}
                      <strong className="font-semibold text-charcoal">
                        variabel paling kiri
                      </strong>{' '}
                      terlebih dahulu pada bentuk sentensial. Strategi ini menjadi dasar bagi{' '}
                      <em>Top-Down Parser</em> (LL).
                    </p>
                  </div>

                  <div className="bg-alabaster border border-blush-border rounded-xl p-4">
                    <span className="font-mono text-sm font-bold text-rose-dusty">
                      Rightmost Derivation (⇒rm)
                    </span>
                    <p className="text-sm text-charcoal-body leading-relaxed mt-1.5">
                      Pada setiap langkah penurunan, mesin selalu mengekspansi{' '}
                      <strong className="font-semibold text-charcoal">
                        variabel paling kanan
                      </strong>{' '}
                      terlebih dahulu. Kebalikan urutan ini menjadi fondasi kerja{' '}
                      <em>Bottom-Up Shift-Reduce Parser</em> (LR).
                    </p>
                  </div>
                </div>

                <p className="text-base text-charcoal-body leading-relaxed">
                  <strong className="font-semibold text-charcoal">
                    Parse Tree (Pohon Penurunan)
                  </strong>{' '}
                  memvisualisasikan derivasi sebagai pohon berakar dengan simbol awal sebagai akar,
                  variabel sebagai simpul cabang internal, dan simbol terminal sebagai daun. Apabila
                  suatu grammar memungkinkan minimal satu untai yang sama memiliki{' '}
                  <strong className="font-semibold text-charcoal">
                    dua atau lebih Parse Tree berbeda
                  </strong>{' '}
                  (misalnya <span className="font-mono">id + id * id</span> pada grammar{' '}
                  <span className="font-mono">E → E + E | E * E | (E) | id</span>), maka grammar
                  tersebut dinyatakan <strong className="text-rose-dusty">ambigu</strong> dan perlu
                  difaktorkan ulang agar makna evaluasi ekspresinya tunggal.
                </p>
              </div>
            )}

            <DerivationParseTreeStepper />
          </div>
        </section>

        {/* ================================================================
            MESIN LOGIC: PUSHDOWN AUTOMATON / PDA (WHAT & HOW)
           ================================================================ */}
        <section id="mesin-pda" className="scroll-mt-24 space-y-8">
          {!labFocusMode && (
            <div className="editorial-card p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="meta-tag bg-blush border border-blush-border px-2.5 py-0.5 rounded-full">
                  04 • MESIN LOGIC (PDA)
                </span>
                <span className="meta-tag">WHAT &amp; HOW PUSHDOWN AUTOMATON</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
                Pushdown Automaton (PDA): Mesin Pengenal Context-Free Language
              </h2>

              <p className="text-base text-charcoal-body leading-relaxed">
                <strong className="font-semibold text-charcoal">What — Definisi Formal:</strong>{' '}
                Sebuah <strong className="font-semibold text-charcoal">Pushdown Automaton</strong>{' '}
                adalah <em>Finite Automaton</em> yang dilengkapi satu memori bantu berbentuk{' '}
                <strong className="text-rose-dusty">Stack LIFO (Last-In, First-Out)</strong>{' '}
                berkapasitas tak terbatas. Secara formal, PDA dinyatakan sebagai 7-tupel{' '}
                <span className="formula-pill">M = (Q, Σ, Γ, δ, q₀, Z₀, F)</span>, di mana{' '}
                <span className="font-mono">Q</span> adalah himpunan <em>state</em>,{' '}
                <span className="font-mono">Σ</span> alfabet pita masukan,{' '}
                <span className="font-mono">Γ</span> alfabet simbol <em>Stack</em>,{' '}
                <span className="font-mono">q₀ ∈ Q</span> <em>state</em> awal,{' '}
                <span className="font-mono">Z₀ ∈ Γ</span> penanda dasar awal <em>Stack</em>, dan{' '}
                <span className="font-mono">F ⊆ Q</span> himpunan <em>accepting states</em>.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-alabaster border border-blush-border rounded-xl p-4">
                  <span className="font-mono text-sm font-bold text-rose-dusty">
                    How — Transisi δ(q, a, X) → (p, γ)
                  </span>
                  <p className="text-sm text-charcoal-body leading-relaxed mt-1.5">
                    Saat berada di <em>state</em> <span className="font-mono">q</span>, mesin
                    membaca simbol pita <span className="font-mono">a ∈ Σ ∪ {'{ε}'}</span>,
                    mengambil (<strong>POP</strong>) simbol puncak <em>Stack</em>{' '}
                    <span className="font-mono">X ∈ Γ</span>, berpindah ke <em>state</em>{' '}
                    <span className="font-mono">p</span>, lalu menumpuk (<strong>PUSH</strong>)
                    untai <span className="font-mono">γ ∈ Γ*</span> menggantikan{' '}
                    <span className="font-mono">X</span>.
                  </p>
                </div>

                <div className="bg-alabaster border border-blush-border rounded-xl p-4">
                  <span className="font-mono text-sm font-bold text-rose-dusty">
                    Kriteria Penerimaan (Acceptance)
                  </span>
                  <p className="text-sm text-charcoal-body leading-relaxed mt-1.5">
                    Suatu untai dinyatakan <strong>Accepted</strong> apabila seluruh karakter pada
                    pita masukan habis dibaca dan mesin mencapai{' '}
                    <strong className="font-semibold text-charcoal">Final State</strong> (
                    <span className="font-mono">q ∈ F</span>) atau mengosongkan{' '}
                    <strong className="font-semibold text-charcoal">Empty Stack</strong> secara
                    ekuivalen.
                  </p>
                </div>
              </div>
            </div>
          )}

          <PdaStackSimulator externalSample={pdaSample} />
        </section>

        {/* ================================================================
            CONTOH NYATA CFG & CFL
           ================================================================ */}
        {!labFocusMode && (
          <section id="contoh-simulasi" className="scroll-mt-24 space-y-8">
            <div className="border-b border-blush-border pb-5">
              <span className="meta-tag bg-blush border border-blush-border px-2.5 py-1 rounded-full">
                05 • CONTOH KONKRET CFG &amp; CFL
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mt-3 tracking-tight">
                Empat Pola Nyata Context-Free Grammar
              </h2>
              <p className="mt-3 text-base text-charcoal-body leading-relaxed max-w-3xl">
                Berikut adalah empat konstruksi <em>Context-Free Grammar</em> klasik beserta aturan
                produksi, mekanisme rekursi, serta perbandingan untai yang diterima (
                <em>Accepted</em>) dan ditolak (<em>Rejected</em>).
              </p>
            </div>

            <CfgExamplesSection onTestInPda={handleTestInPda} />
          </section>
        )}

        {/* ================================================================
            BAGIAN 2: PEMANFAATAN PENGETAHUAN TEORI BAHASA FORMAL & AUTOMATA
           ================================================================ */}
        {!labFocusMode && (
          <section id="bagian-2" className="scroll-mt-24 space-y-8">
            <div className="border-b border-blush-border pb-5">
              <span className="meta-tag bg-blush border border-blush-border px-2.5 py-1 rounded-full">
                BAGIAN 02
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mt-3 tracking-tight">
                Pemanfaatan Pengetahuan Teori Bahasa Formal &amp; Automata
              </h2>
              <p className="mt-3 text-base text-charcoal-body leading-relaxed max-w-3xl">
                Konsep formal <em>Regular Automata</em>, <em>Context-Free Grammar</em>, dan{' '}
                <em>Pushdown Automaton</em> bukan sekadar abstraksi teoretis, melainkan fondasi
                langsung pada empat ranah utama rekayasa sistem komputasi modern.
              </p>
            </div>

            <ApplicationsSection />
          </section>
        )}
      </main>

      <footer className="border-t border-blush-border bg-white mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="meta-tag">TEORI BAHASA FORMAL &amp; OTOMATA</span>
            <p className="font-serif text-lg font-semibold text-charcoal mt-1">
              Context-Free Grammar &amp; Pemanfaatan Teori Otomata
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-charcoal">
            <span className="bg-blush border border-blush-border px-2.5 py-1 rounded-md">
              Chomsky Type-2
            </span>
            <span className="bg-alabaster border border-blush-border px-2.5 py-1 rounded-md">
              CFG • CFL • PDA
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
