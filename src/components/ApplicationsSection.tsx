import React from 'react';
import { Terminal, MessageSquareText, FileJson2, ShieldCheck } from 'lucide-react';

export const ApplicationsSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* 1. Compiler & Parser Bahasa Pemrograman */}
      <article className="editorial-card p-5 sm:p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="meta-tag bg-blush border border-blush-border px-2.5 py-0.5 rounded-full">
              PEMANFAATAN 01
            </span>
            <span className="meta-tag">DFA + CFG → AST</span>
          </div>

          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal mt-3 flex items-center gap-2.5">
            <Terminal className="w-5 h-5 text-rose-dusty shrink-0" />
            <span>Compiler &amp; Parser Bahasa Pemrograman</span>
          </h3>

          <p className="mt-3 text-sm sm:text-base text-charcoal-body leading-relaxed">
            Bagian depan (<em>frontend</em>) setiap <em>compiler</em> dan <em>interpreter</em>{' '}
            menggabungkan dua kelas otomata secara berurutan. Tahap{' '}
            <strong className="font-semibold text-charcoal">Lexical Analysis (Lexer)</strong>{' '}
            memanfaatkan <em>Regular Expression</em> dan <em>Deterministic Finite Automaton</em>{' '}
            (DFA) untuk memindai karakter mentah menjadi deretan <em>token</em>. Selanjutnya, tahap{' '}
            <strong className="font-semibold text-charcoal">Syntax Analysis (Parser)</strong>{' '}
            menggunakan aturan <em>Context-Free Grammar</em> (algoritma LL, LR, atau Recursive
            Descent) untuk memvalidasi tata bahasa dan membangun{' '}
            <strong className="font-semibold text-charcoal">Abstract Syntax Tree (AST)</strong>.
          </p>
        </div>

        {/* Crisp Vector Diagram: Compiler Frontend Pipeline */}
        <div className="mt-5 bg-alabaster border border-blush-border rounded-xl p-3.5">
          <svg
            viewBox="0 0 460 120"
            className="w-full h-auto"
            role="img"
            aria-label="Diagram Alur Lexical Analysis dan Syntax Analysis menuju AST"
          >
            <defs>
              <marker
                id="app-arrow-1"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#BE4B6E" />
              </marker>
            </defs>

            {/* Box 1: Source */}
            <rect
              x="8"
              y="26"
              width="92"
              height="68"
              rx="10"
              fill="#FFFFFF"
              stroke="#EAD6DC"
              strokeWidth="1.75"
            />
            <text
              x="54"
              y="52"
              textAnchor="middle"
              className="font-mono text-[10px] font-bold"
              fill="#BE4B6E"
            >
              SOURCE CODE
            </text>
            <text
              x="54"
              y="72"
              textAnchor="middle"
              className="font-mono text-[11px] font-semibold"
              fill="#1E1A1B"
            >
              x = a + b * 2
            </text>

            <line
              x1="102"
              y1="60"
              x2="128"
              y2="60"
              stroke="#BE4B6E"
              strokeWidth="2"
              markerEnd="url(#app-arrow-1)"
            />

            {/* Box 2: Lexer DFA */}
            <rect
              x="132"
              y="26"
              width="98"
              height="68"
              rx="10"
              fill="#FDF2F5"
              stroke="#D97793"
              strokeWidth="1.75"
            />
            <text
              x="181"
              y="49"
              textAnchor="middle"
              className="font-mono text-[10px] font-bold"
              fill="#BE4B6E"
            >
              LEXER (DFA)
            </text>
            <text
              x="181"
              y="66"
              textAnchor="middle"
              className="font-mono text-[9.5px]"
              fill="#1E1A1B"
            >
              [ID][=][ID][+]
            </text>
            <text
              x="181"
              y="80"
              textAnchor="middle"
              className="font-mono text-[9.5px]"
              fill="#1E1A1B"
            >
              [ID][*][NUM]
            </text>

            <line
              x1="232"
              y1="60"
              x2="258"
              y2="60"
              stroke="#BE4B6E"
              strokeWidth="2"
              markerEnd="url(#app-arrow-1)"
            />

            {/* Box 3: Parser CFG */}
            <rect
              x="262"
              y="26"
              width="96"
              height="68"
              rx="10"
              fill="#FDF2F5"
              stroke="#BE4B6E"
              strokeWidth="2"
            />
            <text
              x="310"
              y="50"
              textAnchor="middle"
              className="font-mono text-[10px] font-bold"
              fill="#BE4B6E"
            >
              PARSER (CFG)
            </text>
            <text
              x="310"
              y="68"
              textAnchor="middle"
              className="font-mono text-[9.5px]"
              fill="#1E1A1B"
            >
              LL / LR Stack
            </text>
            <text
              x="310"
              y="81"
              textAnchor="middle"
              className="font-mono text-[9.5px]"
              fill="#1E1A1B"
            >
              Type-2 Rules
            </text>

            <line
              x1="360"
              y1="60"
              x2="384"
              y2="60"
              stroke="#BE4B6E"
              strokeWidth="2"
              markerEnd="url(#app-arrow-1)"
            />

            {/* Mini AST */}
            <rect
              x="388"
              y="14"
              width="64"
              height="92"
              rx="10"
              fill="#FFFFFF"
              stroke="#1E1A1B"
              strokeWidth="1.5"
            />
            <text
              x="420"
              y="29"
              textAnchor="middle"
              className="font-mono text-[9.5px] font-bold"
              fill="#1E1A1B"
            >
              AST
            </text>
            <line x1="420" y1="45" x2="404" y2="66" stroke="#BE4B6E" strokeWidth="1.6" />
            <line x1="420" y1="45" x2="436" y2="66" stroke="#BE4B6E" strokeWidth="1.6" />
            <line x1="436" y1="66" x2="425" y2="90" stroke="#BE4B6E" strokeWidth="1.6" />
            <line x1="436" y1="66" x2="447" y2="90" stroke="#BE4B6E" strokeWidth="1.6" />
            <circle cx="420" cy="45" r="8" fill="#BE4B6E" />
            <text x="420" y="48" textAnchor="middle" className="font-mono text-[10px]" fill="#FFF">
              +
            </text>
            <circle cx="404" cy="68" r="7" fill="#FDF2F5" stroke="#BE4B6E" strokeWidth="1.4" />
            <text
              x="404"
              y="71"
              textAnchor="middle"
              className="font-mono text-[8.5px] font-bold"
              fill="#1E1A1B"
            >
              a
            </text>
            <circle cx="436" cy="68" r="7" fill="#FDF2F5" stroke="#BE4B6E" strokeWidth="1.4" />
            <text
              x="436"
              y="71"
              textAnchor="middle"
              className="font-mono text-[9px] font-bold"
              fill="#1E1A1B"
            >
              *
            </text>
          </svg>
        </div>
      </article>

      {/* 2. Pemrosesan Bahasa Alami (NLP) */}
      <article className="editorial-card p-5 sm:p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="meta-tag bg-blush border border-blush-border px-2.5 py-0.5 rounded-full">
              PEMANFAATAN 02
            </span>
            <span className="meta-tag">CONSTITUENCY PARSING</span>
          </div>

          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal mt-3 flex items-center gap-2.5">
            <MessageSquareText className="w-5 h-5 text-rose-dusty shrink-0" />
            <span>Pemrosesan Bahasa Alami (NLP)</span>
          </h3>

          <p className="mt-3 text-sm sm:text-base text-charcoal-body leading-relaxed">
            Noam Chomsky merumuskan <em>Context-Free Grammar</em> awalnya untuk memodelkan sintaksis
            bahasa manusia. Dalam komputasi linguistik, teknik{' '}
            <strong className="font-semibold text-charcoal">Constituency Parsing</strong> serta{' '}
            <em>Probabilistic CFG (PCFG)</em> dengan algoritma CYK atau Earley mengurai kalimat
            menjadi hierarki frasa nomina (<span className="font-mono">NP</span>) dan frasa verba (
            <span className="font-mono">VP</span>) untuk mengekstraksi subjek, predikat, objek, dan
            mengatasi ambiguitas struktural kalimat.
          </p>
        </div>

        {/* Crisp Vector Diagram: NLP Constituency Tree */}
        <div className="mt-5 bg-alabaster border border-blush-border rounded-xl p-3.5">
          <svg
            viewBox="0 0 460 120"
            className="w-full h-auto"
            role="img"
            aria-label="Diagram Pohon Konstituen Kalimat Bahasa Indonesia"
          >
            {/* Edges */}
            <line x1="220" y1="22" x2="115" y2="54" stroke="#BE4B6E" strokeWidth="1.8" />
            <line x1="220" y1="22" x2="310" y2="54" stroke="#BE4B6E" strokeWidth="1.8" />
            <line x1="115" y1="62" x2="115" y2="92" stroke="#D97793" strokeWidth="1.6" />
            <line x1="310" y1="62" x2="245" y2="92" stroke="#D97793" strokeWidth="1.6" />
            <line x1="310" y1="62" x2="375" y2="92" stroke="#D97793" strokeWidth="1.6" />

            {/* Root S */}
            <rect
              x="196"
              y="8"
              width="48"
              height="22"
              rx="6"
              fill="#BE4B6E"
            />
            <text
              x="220"
              y="23"
              textAnchor="middle"
              className="font-mono text-[11px] font-bold"
              fill="#FFFFFF"
            >
              S
            </text>

            {/* NP */}
            <rect
              x="85"
              y="46"
              width="60"
              height="22"
              rx="6"
              fill="#FDF2F5"
              stroke="#BE4B6E"
              strokeWidth="1.6"
            />
            <text
              x="115"
              y="61"
              textAnchor="middle"
              className="font-mono text-[10.5px] font-bold"
              fill="#1E1A1B"
            >
              NP
            </text>

            {/* VP */}
            <rect
              x="280"
              y="46"
              width="60"
              height="22"
              rx="6"
              fill="#FDF2F5"
              stroke="#BE4B6E"
              strokeWidth="1.6"
            />
            <text
              x="310"
              y="61"
              textAnchor="middle"
              className="font-mono text-[10.5px] font-bold"
              fill="#1E1A1B"
            >
              VP
            </text>

            {/* Leaves */}
            <rect
              x="65"
              y="88"
              width="100"
              height="24"
              rx="6"
              fill="#FFFFFF"
              stroke="#1E1A1B"
              strokeWidth="1.4"
            />
            <text
              x="115"
              y="104"
              textAnchor="middle"
              className="font-mono text-[10.5px] font-semibold"
              fill="#1E1A1B"
            >
              "Mahasiswa"
            </text>

            <rect
              x="197"
              y="88"
              width="96"
              height="24"
              rx="6"
              fill="#FFFFFF"
              stroke="#1E1A1B"
              strokeWidth="1.4"
            />
            <text
              x="245"
              y="104"
              textAnchor="middle"
              className="font-mono text-[10.5px] font-semibold"
              fill="#1E1A1B"
            >
              "membangun"
            </text>

            <rect
              x="325"
              y="88"
              width="102"
              height="24"
              rx="6"
              fill="#FFFFFF"
              stroke="#1E1A1B"
              strokeWidth="1.4"
            />
            <text
              x="376"
              y="104"
              textAnchor="middle"
              className="font-mono text-[10.5px] font-semibold"
              fill="#1E1A1B"
            >
              "NP: parser"
            </text>
          </svg>
        </div>
      </article>

      {/* 3. Validasi Format Data & Dokumen Terstruktur */}
      <article className="editorial-card p-5 sm:p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="meta-tag bg-blush border border-blush-border px-2.5 py-0.5 rounded-full">
              PEMANFAATAN 03
            </span>
            <span className="meta-tag">JSON • XML • HTML DOM</span>
          </div>

          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal mt-3 flex items-center gap-2.5">
            <FileJson2 className="w-5 h-5 text-rose-dusty shrink-0" />
            <span>Validasi Format Data &amp; Dokumen Terstruktur</span>
          </h3>

          <p className="mt-3 text-sm sm:text-base text-charcoal-body leading-relaxed">
            Format pertukaran data modern seperti <strong className="font-semibold text-charcoal">JSON</strong>{' '}
            (spesifikasi RFC 8259), <strong className="font-semibold text-charcoal">XML</strong>,
            dan <strong className="font-semibold text-charcoal">HTML</strong> didefinisikan secara
            resmi menggunakan notasi CFG (<em>Backus-Naur Form / BNF</em>). Sebuah objek JSON dapat
            memuat <em>array</em> yang di dalamnya kembali memuat objek hingga kedalaman tak
            terbatas—struktur rekursif yang divalidasi oleh mesin berbasis <em>Stack</em> sebelum
            diubah menjadi struktur objek di memori atau pohon DOM peramban.
          </p>
        </div>

        {/* Crisp Vector Diagram: JSON / XML Stack Nesting */}
        <div className="mt-5 bg-alabaster border border-blush-border rounded-xl p-3.5">
          <svg
            viewBox="0 0 460 120"
            className="w-full h-auto"
            role="img"
            aria-label="Diagram Validasi Struktur Bersarang JSON dan XML menggunakan Stack"
          >
            {/* Nested Arcs */}
            <path
              d="M 46 66 Q 150 6 254 66"
              fill="none"
              stroke="#BE4B6E"
              strokeWidth="2"
            />
            <path
              d="M 98 66 Q 150 28 202 66"
              fill="none"
              stroke="#D97793"
              strokeWidth="2"
            />

            {/* Tokens */}
            {[
              { x: 26, label: '{' },
              { x: 78, label: '[' },
              { x: 130, label: '"id"' },
              { x: 182, label: ']' },
              { x: 234, label: '}' },
            ].map((tok, i) => (
              <g key={i}>
                <rect
                  x={tok.x}
                  y="68"
                  width="40"
                  height="30"
                  rx="7"
                  fill={tok.label === '"id"' ? '#FFFFFF' : '#FDF2F5'}
                  stroke={tok.label === '"id"' ? '#1E1A1B' : '#BE4B6E'}
                  strokeWidth="1.6"
                />
                <text
                  x={tok.x + 20}
                  y="87"
                  textAnchor="middle"
                  className="font-mono text-[11.5px] font-bold"
                  fill="#1E1A1B"
                >
                  {tok.label}
                </text>
              </g>
            ))}

            {/* Right mini BNF grammar card */}
            <rect
              x="296"
              y="18"
              width="154"
              height="86"
              rx="10"
              fill="#FFFFFF"
              stroke="#EAD6DC"
              strokeWidth="1.75"
            />
            <text
              x="310"
              y="38"
              className="font-mono text-[9.5px] font-bold"
              fill="#BE4B6E"
            >
              ATURAN BNF JSON:
            </text>
            <text
              x="310"
              y="56"
              className="font-mono text-[9.5px] font-semibold"
              fill="#1E1A1B"
            >
              Val → Obj | Arr | Str
            </text>
            <text
              x="310"
              y="73"
              className="font-mono text-[9.5px] font-semibold"
              fill="#1E1A1B"
            >
              Obj → &apos;&#123;&apos; Pair &apos;&#125;&apos;
            </text>
            <text
              x="310"
              y="90"
              className="font-mono text-[9.5px] font-semibold"
              fill="#1E1A1B"
            >
              Arr → &apos;[&apos; Val &apos;]&apos;
            </text>
          </svg>
        </div>
      </article>

      {/* 4. Pemodelan Sistem & Verifikasi Protokol */}
      <article className="editorial-card p-5 sm:p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="meta-tag bg-blush border border-blush-border px-2.5 py-0.5 rounded-full">
              PEMANFAATAN 04
            </span>
            <span className="meta-tag">FSM &amp; MODEL CHECKING</span>
          </div>

          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal mt-3 flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-rose-dusty shrink-0" />
            <span>Pemodelan Sistem &amp; Verifikasi Protokol</span>
          </h3>

          <p className="mt-3 text-sm sm:text-base text-charcoal-body leading-relaxed">
            Teori otomata menjadi tulang punggung rekayasa keandalan sistem melalui{' '}
            <strong className="font-semibold text-charcoal">Finite State Machines (FSM)</strong>{' '}
            dan <em>Pushdown Systems</em>. Mulai dari perancangan rangkaian sekuensial sirkuit
            digital, pengelolaan siklus hidup antarmuka pengguna (<em>UI / Game State</em>), hingga
            verifikasi formal protokol jaringan seperti jabat tangan TCP untuk membuktikan ketiadaan{' '}
            <strong className="font-semibold text-charcoal">deadlock</strong> maupun{' '}
            <em>race condition</em>.
          </p>
        </div>

        {/* Crisp Vector Diagram: Protocol FSM Verification */}
        <div className="mt-5 bg-alabaster border border-blush-border rounded-xl p-3.5">
          <svg
            viewBox="0 0 460 120"
            className="w-full h-auto"
            role="img"
            aria-label="Diagram Finite State Machine Verifikasi Protokol"
          >
            <defs>
              <marker
                id="app-arrow-4"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#BE4B6E" />
              </marker>
            </defs>

            {/* State 1: IDLE */}
            <rect
              x="16"
              y="42"
              width="86"
              height="38"
              rx="19"
              fill="#FFFFFF"
              stroke="#BE4B6E"
              strokeWidth="2"
            />
            <text
              x="59"
              y="65"
              textAnchor="middle"
              className="font-mono text-[10.5px] font-bold"
              fill="#1E1A1B"
            >
              IDLE
            </text>

            {/* Arrow IDLE -> SYN_SENT */}
            <line
              x1="104"
              y1="61"
              x2="152"
              y2="61"
              stroke="#BE4B6E"
              strokeWidth="2"
              markerEnd="url(#app-arrow-4)"
            />
            <text
              x="128"
              y="52"
              textAnchor="middle"
              className="font-mono text-[9.5px] font-semibold"
              fill="#BE4B6E"
            >
              SYN
            </text>

            {/* State 2: HANDSHAKE */}
            <rect
              x="156"
              y="42"
              width="112"
              height="38"
              rx="19"
              fill="#FDF2F5"
              stroke="#BE4B6E"
              strokeWidth="2"
            />
            <text
              x="212"
              y="65"
              textAnchor="middle"
              className="font-mono text-[10.5px] font-bold"
              fill="#1E1A1B"
            >
              HANDSHAKE
            </text>

            {/* Arrow HANDSHAKE -> ESTABLISHED */}
            <line
              x1="270"
              y1="61"
              x2="322"
              y2="61"
              stroke="#BE4B6E"
              strokeWidth="2"
              markerEnd="url(#app-arrow-4)"
            />
            <text
              x="296"
              y="52"
              textAnchor="middle"
              className="font-mono text-[9.5px] font-semibold"
              fill="#BE4B6E"
            >
              ACK
            </text>

            {/* State 3: ESTABLISHED */}
            <rect
              x="326"
              y="42"
              width="118"
              height="38"
              rx="19"
              fill="#DCFCE7"
              stroke="#15803D"
              strokeWidth="2"
            />
            <text
              x="385"
              y="65"
              textAnchor="middle"
              className="font-mono text-[10.5px] font-bold"
              fill="#14532D"
            >
              ESTABLISHED
            </text>

            {/* Return arc TIMEOUT / FIN */}
            <path
              d="M 385 82 Q 222 118 59 82"
              fill="none"
              stroke="#D97793"
              strokeWidth="1.75"
              strokeDasharray="4 3"
              markerEnd="url(#app-arrow-4)"
            />
            <text
              x="222"
              y="112"
              textAnchor="middle"
              className="font-mono text-[9.5px] font-semibold"
              fill="#1E1A1B"
            >
              FIN / RESET → Bebas Deadlock (Terverifikasi)
            </text>
          </svg>
        </div>
      </article>
    </div>
  );
};
