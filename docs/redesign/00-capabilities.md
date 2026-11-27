# 00 - Daftar Kapabilitas Lingkungan V2 (Skills, MCP Servers, Tools & Library Motion)

Dokumen ini mencatat seluruh *skills*, *MCP servers*, *subagents*, *tools*, serta verifikasi dokumentasi terbaru library motion (`gsap`, `@gsap/react`, `motion`, `lenis`) yang diaktifkan pada **Redesign V2 AKURA POS** (`vercel/Akura-main`), sesuai instruksi Bagian 0.1.

---

## 1. Native Tools & Subagents yang Tersedia

| Kategori | Nama Tool / Subagent | Status | Peran dalam Redesign V2 Website AKURA |
|---|---|---|---|
| **File & Dokumen** | `read_file`, `write_file`, `edit_file` | **Aktif** | Membaca kode sumber website (`vercel/Akura-main`), kode aplikasi Flutter (`lib/`), dokumen strategi (`docs/15-pricing-stp-strategy.md`), serta menulis dokumentasi (`05-v2-diagnosis.md`, `06-v2-plan.md`, `07-v2-qa-report.md`) dan kode implementasi per scene. |
| **Eksekusi & Testing** | `run_command`, `manage_task` | **Aktif** | Menjalankan `npx modern-web-guidance`, skrip penghitung kata & verifikasi i18n, `npm test`, `npm run build`, Lighthouse audit, serta server lokal Next.js untuk pengambilan screenshot V1 & V2. |
| **Browser & Visual QA** | Subagent `browser` | **Aktif (Fase 1, 3, & 4)** | Membuka halaman lokal (`localhost:3000` / port aktif), memverifikasi visual hasil build V1 (`docs/redesign/v1-screenshots/`) di `390px` dan `1440px`, serta memverifikasi setiap scene V2 (`docs/redesign/v2-screenshots/`) di `390px`, `768px`, `1440px` dan mode `prefers-reduced-motion`. |
| **Aset Gambar** | Subagent `image-generator` | **Siaga** | Tersedia bila diperlukan, namun proyek ini memprioritaskan logo resmi AKURA (`assets/images/logo.png`), foto menu nyata (`assets/menu/*.jpg`), dan komponen layar aplikasi HTML/CSS yang setia pada UI Flutter asli (tanpa teks TODO/placeholder di UI). |
| **Komunikasi & Orkestrasi** | `ask_question`, `invoke_subagent`, `send_message`, `manage_subagents`, `run_workflow`, `swarm`, `update_steps`, `update_focus` | **Aktif** | Mengelola alur persetujuan rencana V2 dan delegasi subagent `browser`. |
| **Web & Katalog Dokumentasi** | `search_web`, `search_marketplace`, `list_plugin_accounts` | **Aktif** | Memverifikasi dokumentasi resmi terbaru & lisensi `gsap@3.15.1` (termasuk `ScrollTrigger`, `SplitText`, `DrawSVGPlugin`), `@gsap/react@2.1.2`, `motion@14.14.0`, dan `lenis@1.3.27`. |

---

## 2. MCP Servers yang Tersedia

| Nama MCP Server | Tools Utama | Status | Alasan Pemakaian / Tidak Dipakai |
|---|---|---|---|
| `firebase` | `firestore_*`, `firebase_get_project`, `firebase_validate_security_rules`, `developerknowledge_*` | **Siaga** | Tersedia untuk referensi dokumentasi Google/Firebase jika diperlukan; website landing page berjalan di Next.js (Vercel) tanpa memodifikasi database produksi Firestore. |
| `flutter_dart-mcp-server` | `analyze_files`, `get_runtime_errors`, `hot_reload`, `widget_inspector` | **Tidak Dipakai** | Khusus untuk runtime aplikasi Flutter/Dart. Pembacaan struktur UI Flutter (`lib/screens/*`) untuk membangun komponen layar aplikasi setia di web dilakukan via `read_file`. |
| `gemini-api_gemini-api-docs` | `gemini_get_doc` | **Tidak Dipakai** | Website landing page tidak memanggil Gemini API secara langsung. |
| `supabase_mcp` | `list_projects`, `execute_sql`, `apply_migration`, dll. | **Tidak Dipakai** | AKURA POS menggunakan stack Flutter + Firebase dan Next.js di Vercel, bukan Supabase. |
| `Roblox_Studio` | `execute_luau`, `search_game_tree`, dll. | **Tidak Dipakai** | Khusus untuk pengembangan game Roblox Studio, tidak relevan dengan website AKURA POS. |

---

## 3. Daftar Skills yang Dibaca dan Diaktifkan (`SKILL.md`)

Seluruh `SKILL.md` di bawah ini telah dibaca ulang secara penuh pada sesi V2 ini dan diaktifkan sebagai pedoman kerja:

| Nama Skill | Kategori | Status | Cara Penerapan pada Redesign V2 |
|---|---|---|---|
| `modern-web-guidance` | Frontend / Web Platform | **Aktif (Dibaca & Диjalankan)** | Telah dieksekusi (`search` & `retrieve` untuk `motion`, `lazy-load-video-and-audio`, `optimize-image-priority`): mengatur animasi compositor (`transform`, `opacity`), `@media (prefers-reduced-motion: no-preference)`, atribut dimensi eksplisit pada `<video>`/`<img>`, dan `fetchpriority="high"` pada visual utama Hero. |
| `antislop` | Core Quality & Anti-Template Filter | **Aktif (Dibaca)** | Mengaktifkan aturan Hard Gate, Purpose-Gate, Liveliness Dials (`ENERGY 3 / RHYTHM 3 / MOTION 3` dengan fallback reduced-motion), dan Delivery Gate untuk memberantas seluruh rasa "template AI". |
| `antislop-ui` | UI & Visual Design | **Aktif (Dibaca)** | Menghapus total eyebrow mono-caps berwarna ungu, kartu-dalam-kartu, daftar centang seragam, kode internal `S1-S4`, dan kotak placeholder `[TODO]` dari UI; menggantinya dengan bahasa desain **"Meja Kasir"** (kertas struk thermal, tinta hitam-kebiruan, aksen merah sambal/terakota tinta, sorot kuning stabilo, tepi struk bergerigi). |
| `antislop-copywriting` | Copywriting & Content Diet | **Aktif (Dibaca)** | Menegakkan diet konten ketat (<= 350 kata terlihat di landing, judul <= 8 kata tanpa titik, kalimat pendukung <= 16 kata, bebas kalimat meta yang mengumumkan "kami jujur / terverifikasi", bebas *em dash*). |
| `antislop-human` | Accessibility (WCAG AA) | **Aktif (Dibaca)** | Memastikan kontras teks >= 4.5:1 (normal) dan >= 3:1 (besar/komponen), fokus keyboard logis yang tidak terjebak oleh pin `ScrollTrigger`, tautan "Lewati cerita", target sentuh >= `44x44px`, dan tampilan statis utuh pada `prefers-reduced-motion: reduce` maupun tanpa JS. |
| `antislop-layoutmobile` | Mobile-First & Responsive | **Aktif (Dibaca)** | Memastikan panjang scroll <= 8 layar di mobile (`390x844`) dan <= 6 layar di desktop (`1440x900`); cerita scroll 5 beat menggunakan `position: sticky` ringan di mobile (`< 900px`) tanpa pin GSAP yang menjebak jempol. |
| `antislop-code` | Kualitas Kode & Komentar | **Aktif (Dibaca)** | Menjaga komentar kode tetap ringkas, bernilai teknis, tanpa banner/separator dekoratif. |
| `a11y-debugging` | Accessibility Auditing | **Aktif (Dibaca)** | Panduan pemeriksaan pohon aksesibilitas, urutan heading (`h1`-`h3`), label form, dan urutan fokus keyboard. |
| `debug-optimize-lcp` | Performance & Core Web Vitals | **Aktif (Dibaca)** | Memastikan JS awal (gzip) <= 200 KB, LCP mobile < 2,5 detik, CLS < 0,05, Lighthouse mobile Performance >= 85, dan pemuatan GSAP/SplitText yang tidak memblokir render awal Hero. |
| `brainstorming` & `writing-plans` | Discovery & Perencanaan V2 | **Aktif (Dibaca)** | Memandu penyusunan diagnosis (`05-v2-diagnosis.md`) dan rencana storyboard scroll (`06-v2-plan.md`) sebelum berhenti untuk meminta persetujuan pengguna. |
| `test-driven-development` & `verification-before-completion` | Testing & Quality Gate | **Aktif (Dibaca)** | Memastikan pengujian otomatis untuk budget kata landing page (`<= 350 kata`), larangan kata/pola AI, kalkulasi harga, kelengkapan i18n ID/EN, dan bukti screenshot sebelum klaim selesai. |
| `executing-plans` & `subagent-driven-development` | Eksekusi Rencana | **Aktif (Dibaca)** | Mengatur eksekusi implementasi per scene di Fase 3 dan QA di Fase 4 setelah rencana V2 disetujui pengguna. |
| `using-superpowers` | Orkestrasi Skill | **Aktif (Dibaca)** | Memastikan alur kerja eksplisit dari prompt V2 pengguna menjadi prioritas tertinggi dengan disiplin skill penuh. |
| `chrome-devtools` & `generative_ui` | Inspeksi Browser & Visualisasi | **Aktif (Dibaca)** | Panduan inspeksi DOM, console errors, network waterfall, dan visualisasi komponen. |

---

## 4. Verifikasi Dokumentasi & Lisensi Terbaru Library Motion (Bagian 0.1.3 & Bagian 7)

Telah diverifikasi langsung melalui registry `npm` dan dokumentasi resmi terbaru (2025/2026):

| Paket | Versi Terbaru (`npm`) | Status Lisensi Resmi | Catatan API Terbaru yang Dipakai |
|---|---|---|---|
| `gsap` | **`3.15.1`** | **100% Gratis (Standard 'no charge' license)** pasca akuisisi oleh Webflow — mencakup seluruh plugin yang dulunya berbayar (*Club GSAP*), termasuk **`SplitText`**, **`ScrollTrigger`**, dan **`DrawSVGPlugin`**, untuk penggunaan komersial maupun non-komersial tanpa token `.npmrc`. | - `SplitText.create(target, { type: "lines", mask: "lines", autoSplit: true, aria: "auto", onSplit(self) { ... } })`: fitur baru GSAP 3.13+ yang otomatis membungkus baris dengan mask `overflow: clip`, menjaga aksesibilitas pembaca layar (`aria: "auto"`), dan otomatis *re-split* saat font selesai dimuat atau layar berubah ukuran.<br>- `gsap.matchMedia()` untuk memisahkan animasi `desktop` (`>= 900px`), `mobile` (`< 900px`), dan `reduce` (`prefers-reduced-motion: reduce`). |
| `@gsap/react` | **`2.1.2`** | Gratis (GSAP Standard License) | - Hook `useGSAP(() => { ... }, { scope: containerRef, dependencies: [...] })` untuk *automatic cleanup* (`context.revert()`) yang aman terhadap React 19 Strict Mode. |
| `motion` | **`14.14.0`** | **MIT License** | - Impor modern dari `motion/react` (`LazyMotion`, `domAnimation`, `domMax`, `m`, `AnimatePresence`, `MotionConfig`).<br>- Menggantikan impor legacy `framer-motion` dengan `<MotionConfig reducedMotion="user">` dan pemuatan fitur `domMax` hanya pada komponen yang memakai `layout` / `layoutId` (chip usaha & toggle periode harga). |
| `lenis` | **`1.3.27`** | **MIT License** | - Impor dari `lenis` (`new Lenis({ autoRaf: false })`).<br>- Sinkronisasi frame tunggal dengan GSAP: `lenis.on('scroll', ScrollTrigger.update)` dan `gsap.ticker.add((t) => lenis.raf(t * 1000))` + `gsap.ticker.lagSmoothing(0)`. Dimatikan otomatis bila `prefers-reduced-motion: reduce` aktif. |

---

## 5. Skills di Lingkungan yang Tidak Dipakai (beserta Alasannya)

| Kelompok Skill | Nama Skill | Alasan Singkat Tidak Dipakai |
|---|---|---|
| **Flutter & Dart** | `dart-*`, `flutter-*` | Tugas ini merombak website Next.js/TypeScript di `vercel/Akura-main`. Kode Flutter di `lib/` hanya dibaca untuk meniru struktur visual layar aplikasi secara akurat. |
| **Android Native & iOS** | `android-cli`, `android-device-hub`, `compose-preview`, `xcode-project-setup` | Tidak relevan untuk pengembangan website Next.js. |
| **Firebase Backend & Rules** | `firebase-*`, `firestore-rules-creation`, `extension-to-functions-codebase` | Website tidak mengubah konfigurasi proyek Firebase atau `firestore.rules`. |
| **Genkit & Gemini API** | `developing-genkit-*`, `gemini-*` | Website tidak memanggil SDK Genkit atau Gemini API. |
| **Google Cloud & Supabase** | `gcloud`, `google-cloud-*`, `finding-google-skills`, `retrieving-developer-knowledge`, `supabase*` | Tidak ada operasi GCP CLI maupun database Supabase. |
| **Roblox & Lainnya** | `roblox-*`, `chrome-extensions`, `cookie-debugging`, `memory-leak-debugging`, `troubleshooting`, `agy-customizations`, `antigravity-guide`, `automation`, `diagnosing-superpowers`, `dispatching-parallel-agents`, `finishing-a-development-branch`, `migrate-*`, `plugin`, `receiving-code-review`, `requesting-code-review`, `run-workflow`, `swarm*`, `systematic-debugging`, `ui-plugin-navigation`, `using-git-worktrees`, `writing-skills` | Tidak termasuk dalam ruang lingkup redesign website landing page V2 ini. |
