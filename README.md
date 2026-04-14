# Undangan Digital Premium - Maroon & Gold Edition

Undangan digital berbasis web yang elegan, responsif, dan mudah dikustomisasi. Didesain dengan tema mewah Maroon dan Gold untuk memberikan kesan eksklusif pada hari spesial Anda.

## ✨ Fitur Utama

1.  **Animasi Pembuka (Envelope Reveal)**: Efek animasi amplop mewah yang terbuka saat undangan diklik, memberikan pengalaman interaktif bagi tamu.
2.  **Konfigurasi Terpusat**: Semua data undangan (nama, tanggal, lokasi, musik, dll) dikelola dalam satu file (`src/constants.ts`).
3.  **Countdown Timer**: Penghitung waktu mundur yang akurat hingga hari H acara.
4.  **Integrasi Google Maps**: Menampilkan peta lokasi acara secara langsung (Embed) dan tombol navigasi ke Google Maps.
5.  **Simpan ke Kalender**: Fitur untuk menambahkan jadwal acara ke Google Calendar atau Kalender HP (format .ics) secara otomatis.
6.  **RSVP & Guest Book Digital**: Tamu dapat mengirimkan konfirmasi kehadiran dan ucapan doa yang tersimpan secara real-time di Firebase Firestore.
7.  **Galeri Foto**: Slider foto premium untuk menampilkan momen pre-wedding.
8.  **Hadiah Digital (Digital Gift)**: Informasi nomor rekening atau e-wallet untuk tamu yang ingin memberikan tanda kasih secara digital.
9.  **Musik Latar Otomatis**: Musik latar yang diputar otomatis setelah undangan dibuka dengan kontrol play/pause yang elegan.
10. **Nama Tamu Kustom**: Mendukung parameter URL (misal: `?to=Nama+Tamu`) untuk menampilkan nama tamu secara personal di halaman depan.

## 🛠️ Teknologi yang Digunakan

-   **Frontend**: React.js & TypeScript
-   **Styling**: Tailwind CSS
-   **Animasi**: Framer Motion
-   **Backend/Database**: Firebase Firestore
-   **Icons**: Lucide React
-   **Build Tool**: Vite

## 📊 Model Data

### 1. Model Konfigurasi (`src/constants.ts`)
Struktur data utama yang digunakan untuk merender seluruh isi undangan:

```typescript
export const WEDDING_DATA = {
  groom: { name, fullName, father, mother, instagram, image },
  bride: { name, fullName, father, mother, instagram, image },
  eventDate: "YYYY-MM-DDTHH:mm:ss",
  location: { name, address, mapsUrl, embedUrl },
  quotes: string,
  banks: [{ bank, number, owner }],
  bgMusic: string (URL),
  gallery: string[] (Array of URLs)
};
```

### 2. Model Database (Firebase Firestore)
Data RSVP dan ucapan tamu disimpan dalam koleksi `wishes`:

| Field | Tipe | Deskripsi |
| :--- | :--- | :--- |
| `name` | String | Nama tamu |
| `message` | String | Ucapan doa/pesan |
| `attendance` | String | Status kehadiran ("Hadir" / "Tidak Hadir") |
| `guests` | Number | Jumlah orang yang akan hadir |
| `createdAt` | Timestamp | Waktu pengiriman pesan |

## 🚀 Cara Kustomisasi

1.  **Ubah Data**: Buka file `src/constants.ts` dan sesuaikan nilai variabel di dalamnya.
2.  **Ganti Gambar**: Masukkan URL gambar Anda pada bagian `groom.image`, `bride.image`, dan `gallery`.
3.  **Ganti Musik**: Masukkan URL file audio (.mp3) pada bagian `bgMusic`.
4.  **Ganti Peta**: Ambil kode "Embed a map" dari Google Maps, lalu salin bagian `src="..."` ke variabel `location.embedUrl`.

## 📱 Cara Menggunakan Nama Tamu
Untuk menampilkan nama tamu di undangan, tambahkan parameter `?to=` pada akhir URL undangan Anda:
`https://url-undangan-anda.com/?to=Bapak+Budi+Sekeluarga`
