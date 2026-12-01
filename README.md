# Digital Wedding Invitation – Ayu & Ihsan

Website undangan pernikahan digital (*Digital Wedding Invitation*) bernuansa **Islamic Luxury – Elegant Wedding Invitation**, dibangun menggunakan teknologi murni **HTML5, CSS3, dan JavaScript Vanilla** tanpa ketergantungan framework pihak ketiga.

---

## 1. Identitas Visual & Palet Warna

Berdasarkan referensi visual:
- **Slate Blue (`#3D505F`)**: Background utama elegan bernuansa tenang.
- **Deep Slate (`#344654`)**: Background alternatif kartu dan amplop.
- **Soft Gold (`#C6A653`)** & **Champagne Gold (`#D9BD79`)**: Aksen tipografi, border, dan ornamen botanikal floral.
- **Ivory (`#F7F3EF`)**: Background terang section kontras.
- **Warm White (`#FFFCF8`)**: Warna teks dan card highlight.
- **Dark Gray (`#3D4650`)**: Warna teks bacaan.

### Tipografi
- **Cormorant Garamond** & **Playfair Display**: Nama mempelai dan judul editorial.
- **Great Vibes**: Nama panggilan mempelai dalam aksen handwritten bersambung.
- **Amiri**: Tulisan Arab ayat Al-Qur'an dan kaligrafi.
- **Poppins**: Teks informasi, waktu, alamat, dan form navigasi.

---

## 2. Struktur Direktori

```text
wedding-invitation/
│
├── index.html                  # Halaman utama undangan
├── README.md                   # Panduan penggunaan & deployment
│
├── css/
│   └── style.css               # Styling mobile-first & animasi
│
├── js/
│   └── script.js               # Logika interaktif & konfigurasi
│
└── assets/
    ├── audio/
    │   ├── backsound.mp3       # Musik latar instrumen pernikahan
    │   └── backsound.wav       # Fallback audio format
    ├── images/
    │   ├── cover-floral.png    # Aset referensi visual cover
    │   ├── bride.jpg           # Foto mempelai wanita (Ayu)
    │   ├── groom.jpg           # Foto mempelai pria (Ihsan)
    │   ├── gallery-1.jpg       # Foto galeri 1
    │   ├── gallery-2.jpg       # Foto galeri 2
    │   ├── gallery-3.jpg       # Foto galeri 3
    │   ├── gallery-4.jpg       # Foto galeri 4
    │   ├── gallery-5.jpg       # Foto galeri 5
    │   └── gallery-6.jpg       # Foto galeri 6
    └── ornaments/
        ├── initials-ai.svg     # Monogram logo "AI" emas
        ├── floral-gold.svg     # Ornamen sudut floral gold
        ├── bismillah.svg       # Vektor kaligrafi Bismillah
        ├── divider-gold.svg    # Garis pemisah ornamen emas
        └── islamic-pattern.svg # Motif geometris islami transparan
```

---

## 3. Fitur Utama

1. **Cover Invitation Fullscreen**:
   - Monogram emas logo "AI", tanggal acara, dan placeholder nama tamu terpersonalisasi.
   - Tombol "BUKA UNDANGAN" dengan animasi transisi tirai membuka dan pemutaran audio otomatis.
2. **Personalisasi Nama Tamu**:
   - Otomatis membaca parameter URL `?to=Nama+Tamu` atau `?u=Nama+Tamu`.
   - Contoh: `index.html?to=Bapak+Budi+Santoso`
3. **Hero & Couple Section**:
   - Profil Ayu Khoirunnisa (Putri Alm. Bapak Madhari & Ibu Aminah).
   - Profil Ihsan Nul Amal (Putra Bapak Sahipul & Ibu Suryati).
   - Bingkai foto bernuansa kubah lengkung klasik dengan aksen emas.
4. **Quranic Quote**:
   - Surah Ar-Rum ayat 21 dengan teks Arab kaligrafi Amiri dan terjemahan Bahasa Indonesia.
5. **Real-time Countdown**:
   - Hitung mundur presisi menuju 13 Desember 2026 pukul 09.00 WIB.
6. **Wedding Event & Maps**:
   - Akad Nikah (09.00 – 10.00 WIB) & Resepsi (10.30 – 15.00 WIB).
   - Peta interaktif Masjid Jami' Al-Husna Admiralty Residence.
   - Tombol "Buka Google Maps" & "Simpan ke Google Calendar".
7. **Wedding Gift**:
   - Kartu rekening Bank BRI `024101042073504` a.n Ihsan Nul Amal dengan fitur satu-klik "Salin Nomor Rekening" disertai Toast notifikasi.
8. **RSVP & Guest Wishes**:
   - Formulir kehadiran dan ucapan doa.
   - Dilengkapi konfigurasi Google Apps Script endpoint. Jika belum diisi, sistem memberikan informasi transparan dan menyimpan ucapan sementara di memori browser lokal (*guestbook feed*).
9. **Floating Controls & Bottom Navigation**:
   - Tombol musik melayang (Play / Pause dengan piringan berputar).
   - Tombol bagikan via Web Share API dan WhatsApp.
   - Menu navigasi bawah cepat menuju setiap bagian acara (Awal, Mempelai, Acara, Hadiah, RSVP).

---

## 4. Cara Menjalankan Website

### Opsi A: Menggunakan Live Server (VS Code)
1. Buka folder `wedding-invitation` di Visual Studio Code.
2. Klik kanan `index.html` dan pilih **Open with Live Server**.

### Opsi B: Menggunakan Python Web Server
Jalankan di terminal dalam folder `wedding-invitation`:
```bash
python -m http.server 8000
```
Buka browser di: `http://localhost:8000/?to=Nama+Tamu`

---

## 5. Panduan Kustomisasi

### A. Mengubah Musik Latar
Ganti file `assets/audio/backsound.mp3` dengan lagu pilihan Anda (format MP3).

### B. Mengubah Foto Mempelai
Ganti file-file gambar berikut di dalam folder `assets/images/`:
- `bride.jpg`: Foto mempelai wanita (rasio 3:4 disarankan).
- `groom.jpg`: Foto mempelai pria (rasio 3:4 disarankan).

### C. Mengubah Nomor Rekening
Buka file `index.html` pada bagian `<section id="gift">`:
- Ganti nomor rekening pada tag `<p id="acc-num-bri">`.
- Ganti nama pemilik rekening sesuai kebutuhan.

---

## 6. Integrasi Google Sheets (RSVP)

1. Buat spreadsheet baru di Google Sheets dengan kolom:
   - Kolom A: `Timestamp`
   - Kolom B: `Nama`
   - Kolom C: `Jumlah Tamu`
   - Kolom D: `Kehadiran`
   - Kolom E: `Ucapan`
2. Di Google Sheets, buka menu **Extensions > Apps Script**, masukkan kode:
```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    new Date(),
    data.name,
    data.pax,
    data.status,
    data.message
  ]);
  return ContentService.createTextOutput(JSON.stringify({result: 'success'}))
    .setMimeType(ContentService.MimeType.JSON);
}
```
3. Klik **Deploy > New deployment**, pilih jenis **Web App**.
4. Set *Execute as* = **Me**, dan *Who has access* = **Anyone**.
5. Salin URL Web App yang dihasilkan.
6. Buka `js/script.js`, tempel URL tersebut pada:
```javascript
googleScriptUrl: 'https://script.google.com/macros/s/AKfycb.../exec',
```

---

## 7. Panduan Deployment

Website ini 100% statis tanpa build step (zero build), siap di-upload ke:
- **Netlify**: Cukup drag-and-drop folder `wedding-invitation` ke dashboard Netlify.
- **Vercel**: Hubungkan repository GitHub atau jalankan `vercel` CLI di terminal.
- **GitHub Pages**: Push ke branch `main` atau `gh-pages`, aktifkan GitHub Pages di menu Settings repository.
