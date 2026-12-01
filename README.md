# Taman Ceria

Aplikasi anak (PWA): dongeng, kisah Islami, buku belajar, games edukatif, video YouTube pilihan orang tua, dan catatan tumbuh kembang.

## Pasang di GitHub Pages
1. Buat repo baru, misalnya `taman-ceria`.
2. Upload semua file di folder ini: `index.html`, `content.js`, `privacy.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`.
3. Buka Settings → Pages → Source: `main` / root → Save.
4. Buka `https://<username>.github.io/taman-ceria/` di Safari iPhone → Share → **Add to Home Screen**.

## Suara
- Panel Orang Tua → 🎙️ Suara: pilih gaya "Anak ceria", atur kecepatan & nada.
- Untuk suara paling alami: rekam suara sendiri per halaman (atau upload file audio). Rekaman disimpan di HP (IndexedDB) dan otomatis menggantikan suara komputer.

## Video
Channel resmi bawaan (13): Nussa, Omar & Hana, Hafiz & Hafizah, Yufid Kids, Riko The Series, Learn with Zakaria, Kinderflix, BaLiTa, Bing, Uwa and Friends, Ms Rachel, Papa dan Cherryo, Pinkfong Indonesia, LooLoo Indonesia.
Bisa dimatikan satu per satu di Panel Orang Tua → Video. Daftar ada di konstanta `CHANNELS` di `index.html`.

## Fitur v1.6 — Lebih banyak worksheet & ide main
- `lembar2.js` (file baru): 58 lembar kerja tambahan → total 103 lembar dalam 16 kategori, dengan label usia (1–2, 3–4, 5+ tahun) dan filter usia di aplikasi.
  - Motorik halus: coret bebas, cap jari, gunting lurus/zigzag, gunting & tempel bayangan, cocokkan warna/bentuk.
  - Literasi: susun huruf, huruf awal, huruf hilang, baca & pasangkan, pasangkan & lingkari hijaiyah.
  - Matematika & logika: menulis angka 1–10, banyak-sedikit, pengurangan, jumlah sampai 10, puzzle, urutkan besar-kecil, sudoku gambar.
  - Tema: Diriku & Tubuh, Rumah & Keluarga, Hewan & Tanaman, Kendaraan (angkot, bajaj, becak, unplugged coding), Alam & Cuaca, Kebutuhanku (pakaian, makanan sehat, Isi Piringku).
- PDF per kategori baru: `lembar-motorik.pdf`, `lembar-diri.pdf`, `lembar-rumah.pdf`, `lembar-hewan.pdf`, `lembar-kendaraan.pdf`, `lembar-semesta.pdf`, `lembar-kebutuhan.pdf`.
- Main di Dunia Nyata: 65 ide (dari 26), dikelompokkan: gerak, motorik halus, bahasa, berhitung & logika, sains, seni, kemandirian, sensorik, islami. Ada pilihan "Tampilkan semua usia".

## Fitur v1.5 — Suara natural di semua menu
- Semua kalimat aplikasi (±2.500 kalimat: games, dongeng, kisah, buku, hafalan, Cerita Animasi) punya suara natural "kakak pencerita" yang pelan dan jelas, dibuat dengan TTS offline (Piper, suara id_ID news_tts) lalu disimpan di `suara-v1.json` + `suara-v1-1.mp3` … `suara-v1-9.mp3`.
- Tidak bergantung pada suara bawaan iPhone. Suara HP hanya cadangan untuk kalimat yang belum punya klip.
- Film Seri Tunas (`tunas-2d-*.mp4`, `tunas-3d-*.mp4`) kini sudah berisi narasi suara.
- Panel Orang Tua → Suara: tombol "Dengar suara natural" dan "Unduh semua suara (offline)".
- `tes-suara.html`: halaman pemeriksaan suara HP.

## Fitur v1.4 — Film Seri Tunas di aplikasi
- Menu 🌱 Cerita Animasi punya 3 pilihan: 🔊 Cerita Bergerak (animasi + suara HP), 🎬 Film 3D, 🎞️ Film Kartun.
- Film: `tunas-3d-1.mp4` … `tunas-3d-6.mp4` dan `tunas-2d-1.mp4` … `tunas-2d-6.mp4` (720p, total ±23 MB). Narasi suara HP berjalan mengikuti film. Tombol 💾 menyimpan film ke HP agar bisa ditonton offline.
- Film Seri Tunas juga tampil di menu 📺 Video.
- PDF lembar kerja per kategori: `lembar-pra.pdf`, `lembar-huruf.pdf`, `lembar-hijaiyah.pdf`, `lembar-angka.pdf`, `lembar-hitung.pdf`, `lembar-logika.pdf`, `lembar-warna.pdf`, `lembar-islami.pdf`, `lembar-piagam.pdf`.
- Semua file diletakkan langsung di halaman utama repo (tanpa folder).

## Fitur v1.3 — 🌱 Cerita Animasi & 🖨️ Lembar Kerja
- `cerita.js`: 6 episode Seri Tunas (Pelangi, Wudhu, Gosok Gigi, Berbagi, Adab Makan, Mau Tidur). Animasi SVG + narasi suara perangkat, jalan offline. Tokoh orisinal: Tunas dan Tetes.
- Suara paling natural di iPhone: Pengaturan → Aksesibilitas → Konten Lisan → Suara → Indonesia → unduh suara "Enhanced"/"Premium".
- `lembar.js`: 45 lembar kerja A4 (pra-menulis, huruf A–Z, kata, hijaiyah, angka, berhitung, logika, labirin, mewarnai, doa, wudhu, rukun Islam, piagam). Cetak langsung dari aplikasi (dilindungi gerbang orang tua); nama anak bisa tercetak otomatis.
- PDF per kategori (`lembar-*.pdf`) memunculkan tombol "Buka PDF".

## Fitur v1.2 — 🌷 Kebun Hafalan
- Hafalan doa (11), surat (38), hadits pendek (12), dan 99 Asmaul Husna dengan status: belum, sedang, hafal, perlu murajaah.
- Murajaah otomatis (pengulangan berjarak 1-3-7-14-30-60 hari).
- Misi Hari Ini, Kebun Hafalanku, 12 lencana, kartu Asmaul Husna.
- Peta Petualangan: peti harta setiap 4 hafalan, isinya hadiah nyata dari orang tua (atur di Panel Orang Tua → Hadiah).
- Rekam suara sendiri untuk setiap hafalan.
- Hadits & Asmaul Husna perlu ditinjau ustadz sebelum publikasi.

## Fitur v1.1
- 🗣️ Ayo Bicara: anak menirukan kata, suaranya direkam lalu langsung diputar ulang (tidak disimpan).
- 🧩 Main di Dunia Nyata: 26 kartu kegiatan tanpa layar sesuai usia.
- ☀️ Rutinitas Harian: checklist pagi & malam bergambar.
- 🧠 Hafalan: status hafalan per surat + mode ulang per ayat (butuh internet).
- 👨‍👩‍👧 Multi profil anak: Panel Orang Tua → Pengaturan → Daftar Anak.
- 🌙 Tema hari besar Islam otomatis (kalender Hijriah Ummul Qura).
- 🔤 Kosakata 3 bahasa (Indonesia/Arab/Inggris) di game Jelajah. Kosakata Arab perlu dicek guru.

## Fitur v1.0
- ⭐ Buku Stiker: hadiah saat menyelesaikan cerita/game (maks 8 per hari).
- 🌙 Mode Tidur: murottal, dongeng, atau suara hujan dengan timer berhenti otomatis.
- 📊 Laporan orang tua: waktu layar 7 hari, aktivitas terbanyak, huruf yang sudah dikenalkan.
- 💾 Cadangan data: Panel Orang Tua → Pengaturan → Buat cadangan / Pulihkan.
- `privacy.html`: Kebijakan Privasi (untuk App Store / Play Store).

## Video Offline
- Panel Orang Tua → Video → 📥 Video Offline: pilih file video dari HP, tersimpan di aplikasi (IndexedDB) dan bisa diputar tanpa internet.
- Hanya untuk video milik sendiri / yang punya hak pakai. Video YouTube tidak boleh diunduh (melanggar ketentuan YouTube).

## TV Anak (daftar video) — opsional, nyalakan di Panel Orang Tua → Video → Mode TV Anak
- Butuh YouTube Data API key (gratis). Cara membuat ada di Panel Orang Tua → Video.
- Sebelum dipublikasikan untuk umum: isi `DEFAULT_YT_KEY` di index.html dengan key yang dibatasi ke domain github.io Anda, supaya pengguna tidak perlu membuat key sendiri.
- Daftar video di-cache 12 jam di HP, jadi hemat kuota (kuota gratis 10.000 unit/hari).

## Murottal
- Menu 🎧 Murottal: Al-Fatihah + Juz 'Amma, qari Syaikh Mishary Alafasy (CDN Islamic Network / alquran.cloud).
- Simpan offline: Panel Orang Tua → Murottal → Unduh. Tersimpan di HP (IndexedDB).
- Bisa upload mp3 sendiri per surat (mis. Al-Minshawi bersama anak-anak).

## Menambah konten
- **Video**: lewat Panel Orang Tua → tab Video (tempel link YouTube).
- **Dongeng / Kisah Islami / Buku**: edit array `DONGENG`, `ISLAMI`, `BUKU`, `JELAJAH`, `KATA`, `ABJAD` di `content.js`.
  Format halaman: `['emoji ilustrasi', 'teks cerita']`. Untuk doa: `['teks arab', 'latin', 'arti']`.
- Setelah mengubah file, naikkan versi `CACHE` di `sw.js` (misalnya `v2`) supaya HP mengambil versi baru.

## Sebelum dipublikasikan ke umum
- Minta ustadz meninjau naskah kisah nabi, sahabat, dan doa.
- Jangan menggambarkan sosok/wajah nabi dan sahabat.
- Video: hanya embed resmi YouTube. Jangan mengunduh lalu mengunggah ulang video orang lain.
- Buku dari luar (Let's Read, StoryWeaver): cek lisensi tiap buku dan cantumkan atribusi.
- Data anak tersimpan di perangkat saja (localStorage), tidak dikirim ke server. Tetap sediakan halaman Kebijakan Privasi (UU PDP).
