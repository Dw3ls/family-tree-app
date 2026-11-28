# 🌳 Aplikasi Silsilah Pohon Keluarga Interaktif (Bani Lambri)

Aplikasi web modern dan interaktif untuk memvisualisasikan silsilah garis keturunan keluarga besar lintas generasi, dilengkapi dengan **kalkulasi hubungan kekerabatan otomatis**, **tata letak bebas geser (*drag & drop*) khusus Admin**, dan arsitektur database **SQLite Hybrid (Turso Cloud & Lokal)**.

---

### 🌐 Live Production URL
Aplikasi ini telah aktif di-deploy dan dapat diakses langsung secara publik di:
👉 **[https://keluarga-besar-bani-lambri.vercel.app/](https://keluarga-besar-bani-lambri.vercel.app/)**

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Turso SQLite](https://img.shields.io/badge/Database-Turso%20libSQL-00FFE0?style=for-the-badge&logo=sqlite)](https://turso.tech/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/)

---

## 📸 Tangkapan Layar Aplikasi (*Screenshots*)

### 1. Tampilan Utama Bagan Silsilah & Statistik Keluarga
Navigasi kanvas tak terbatas (*pan & zoom*), kartu profil sirkuler lintas generasi, konektor ortogonal garis keturunan, dan ringkasan statistik keluarga besar secara *real-time*.

![Tampilan Utama Bagan Silsilah](docs/screenshots/01-tampilan-utama-silsilah.jpg)

---

### 2. Penemu & Kalkulator Hubungan Kekerabatan Otomatis
Alat analisis graf untuk menghitung sebutan kekerabatan yang akurat antar dua anggota keluarga (misal: *Cucu ke Nenek*, *Paman ke Keponakan*, *Saudara Sepupu*), dilengkapi rincian generasi dan rantai jalur (*breadcrumbs*).

![Kalkulator Kekerabatan Otomatis](docs/screenshots/02-kalkulator-kekerabatan.jpg)

---

### 3. Visualisasi Sorotan Rantai Kekerabatan pada Kanvas
Saat dua kerabat dipilih, kanvas secara cerdas menyorot garis konektor aktif (*highlight*) yang menghubungkan kedua orang tersebut, sementara cabang keluarga lainnya diredupkan agar alur silsilah terlihat jelas dan mudah dipahami.

![Visualisasi Jalur Kekerabatan](docs/screenshots/03-sorotan-jalur-kekerabatan.jpg)

---

### 4. Manajemen Data Silsilah & Upload Foto (Mode Admin)
Formulir lengkap bagi Admin untuk menambah anggota baru, mengatur hubungan orang tua dan pasangan, mengunggah foto profil dari komputer/HP (terkompresi otomatis), serta mengelola biodata keluarga.

![Formulir Tambah Anggota Baru](docs/screenshots/04-modal-tambah-anggota.jpg)

---

## 🌟 Fitur-Fitur Unggulan

### 1. Kanvas Pohon Silsilah Interaktif
- **Node Sirkuler:** Dilengkapi foto profil, indikator gender, status kehidupan (Masih Hidup / Wafat), nama lengkap, nama panggilan, tahun lahir/wafat, dan domisili.
- **Konektor Ortogonal Dinamis:**
  - **Pernikahan:** Garis horizontal dengan simbol `⚭`.
  - **Garis Keturunan:** Garis ortogonal vertikal halus yang mengalir ke anak-anak dengan panah `↓`.
- **Navigasi Lengkap:** Geser bebas (*pan*), perbesar/perkecil (*zoom*), peta mini (*minimap*), dan tombol **"Pusatkan Tampilan"**.

### 2. Fitur Geser / Drag & Drop Posisi Kustom (Khusus Admin)
- **Aman untuk Publik:** Pengunjung biasa hanya dapat melihat kanvas tanpa mengubah susunan tata letak bagan.
- **Fleksibilitas Admin:** Admin dapat menggeser (*drag*) kartu anggota ke posisi mana pun di kanvas.
- **Simpan Posisi Otomatis:** Koordinat posisi kustom (`custom_x`, `custom_y`) langsung tersimpan permanen di cloud database saat kartu dilepaskan.
- **Tombol Tata Ulang Otomatis:** Admin dapat mengembalikan susunan kartu ke tata letak geometris otomatis kapan saja dengan 1 klik.

### 3. Kalkulator Hubungan Kekerabatan Graf (BFS Algorithm)
- **Pemilihan Langsung di Kanvas:** Klik langsung profil Orang A dan Orang B di kanvas silsilah, atau pilih melalui menu *dropdown*.
- **Kalkulasi Akurat:** Mendeteksi hubungan darah dan pernikahan (Ayah, Ibu, Anak, Kakek, Nenek, Cucu, Buyut, Cicit, Paman/Bibi, Keponakan, Sepupu, Ipar, Mertua, Menantu).
- **Breadcrumbs Alur Hubungan:** Memetakan alur penghubung langkah demi langkah (contoh: `Ridho` ➔ `Bapak` ➔ `Nenek`).

### 4. Pencarian Cepat (*Instant Search Autocomplete*)
- Kolom pencarian responsif di navbar dengan pencarian langsung.
- Memilih hasil pencarian akan langsung menganimasikan kamera kanvas dan memusatkan fokus ke anggota tersebut secara halus.

### 5. Drawer Rincian Biodata & Riwayat Hidup
- Klik kartu anggota untuk membuka panel samping yang memuat riwayat hidup lengkap, kisah warisan keluarga, tempat/tanggal lahir, serta tautan cepat ke profil orang tua, pasangan, dan anak.

### 6. Arsitektur Database SQLite Hybrid (Turso & Lokal)
- **Cloud SQLite (Turso):** Berjalan di AWS Singapore (`libsql://...`) untuk deployment produksi di Vercel dengan latensi super rendah (< 30ms).
- **Local Fallback:** Berjalan otomatis menggunakan file lokal SQLite (`data/family.db`) saat dijalankan secara offline di komputer pengembang.
- **Cadangan Data Mandiri:** Dilengkapi tombol **"Ekspor Data"** dan **"Impor JSON"** untuk membuat file cadangan silsilah keluarga secara offline.

---

## 🎨 Tema Desain & Palet Warna

* **Abu-abu (Zinc / Slate):** Latar belakang kanvas bermotif grid titik, kartu biodata, dan kontur minimalis.
* **Hitam Pekat (Charcoal `#09090b` & `#18181b`):** Header atas, kartu statistik utama, bingkai avatar, dan tombol aksi tegas.
* **Putih Bersih (`#ffffff`):** Latar belakang kartu profil anggota, drawer detail, dan kanvas pohon silsilah.
* **Orange Gelap (`#c2410c` & `#ea580c`):** Aksen penanda aktif, jalur kekerabatan yang disorot, ikon interaktif, dan tombol aksi utama.
* **Tipografi Modern:** Menggunakan font terpadu **Plus Jakarta Sans** di seluruh antarmuka.

---

## 🛠️ Panduan Menjalankan Secara Lokal

### Prasyarat
- **Node.js** (versi 18.x atau yang lebih baru)
- **npm** atau **yarn**

### Langkah Instalasi
1. Clone repositori ini:
   ```bash
   git clone https://github.com/Dw3ls/family-tree-app.git
   cd family-tree-app
   ```

2. Instal dependensi:
   ```bash
   npm install
   ```

3. Konfigurasi Environment Variables:
   Salin `.env.example` menjadi `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   *(Secara default, jika URL Turso dikosongkan, aplikasi akan otomatis menggunakan database SQLite lokal di `data/family.db`).*

4. Jalankan server pengembang:
   ```bash
   npm run dev
   ```
   Buka browser di **`http://localhost:3000`**.

5. Build untuk mode produksi:
   ```bash
   npm run build
   npm run start
   ```

---

## 🔐 Manajemen Mode Admin
Untuk masuk ke Mode Admin:
1. Klik tombol **Admin** di pojok kanan atas navbar.
2. Masukkan kata sandi rahasia admin yang diatur pada variabel lingkungan `ADMIN_SECRET_KEY`.
3. Setelah masuk, Anda memiliki hak akses penuh untuk menambah, mengedit foto/biodata, menggeser tata letak bagan, dan menghapus data silsilah.

---

## 📄 Lisensi
Hak Cipta © 2026 Keluarga Besar Bani Lambri. Seluruh hak cipta dilindungi undang-undang.
Dilisensikan di bawah [MIT License](LICENSE).
