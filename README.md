# Context-Free Grammar & Pemanfaatan Teori Otomata

Aplikasi web akademik satu halaman (*single-page interactive academic blog*) berbahasa Indonesia yang membahas secara mendalam **Context-Free Grammar (CFG)**, **Context-Free Language (CFL)**, **Pushdown Automaton (PDA)**, serta pemanfaatannya pada rekayasa perangkat lunak modern.

## Fitur Utama & Simulator Interaktif

1. **Chomsky Hierarchy Explorer (Visualizer 1):** Eksplorasi interaktif perbandingan **Type-3**, **Type-2 (CFG — Fokus Utama)**, **Type-1**, dan **Type-0** lengkap dengan aturan produksi, model memori, dan contoh bahasa.
2. **Regular Automaton vs CFG Comparator (Simulator 2):** Pengujian berdampingan untai seperti `aabb`, `aaabbb`, `(())`, dan `(()` yang menunjukkan kegagalan *Finite Automaton* tanpa memori bantu dibanding keberhasilan penjodohan rekursif CFG.
3. **CFG Derivation & SVG Parse Tree Stepper (Simulator 3):** Simulasi langkah demi langkah (*Leftmost* vs *Rightmost Derivation*) untuk $S \rightarrow aSb \mid ab$ dan ekspresi aritmetika $E \rightarrow E + E \mid E * E \mid (E) \mid \text{id}$ beserta pembuktian visual ambiguitas *Parse Tree*.
4. **Live PDA Stack & State Simulator (Simulator 4):** Simulasi mesin *Pushdown Automaton* secara langsung yang menampilkan *input tape pointer*, diagram transisi *state* ($q_0, q_1, q_2$), animasi vertikal **LIFO Stack** (*push/pop*), tabel log transisi, serta vonis `Accepted` / `Rejected`.
5. **Contoh Nyata & Pemanfaatan Rekayasa (Bagian 2):** Kartu dan diagram vektor untuk *Compiler & Parser (AST)*, *Pemrosesan Bahasa Alami (NLP)*, *Validasi JSON/XML/HTML*, serta *Pemodelan FSM & Verifikasi Protokol*.

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

Untuk membangun berkas statis produksi (`./dist`):

```bash
npm run build
```

## Deployment ke GitHub Pages

Proyek ini sudah dikonfigurasi dengan `base: './'` pada `vite.config.ts` dan alur kerja otomatis `.github/workflows/deploy.yml` menggunakan `actions/deploy-pages@v4`. Cukup aktifkan **Settings → Pages → Source: GitHub Actions** pada repositori GitHub Anda.
