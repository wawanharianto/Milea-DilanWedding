/**
 * KONFIGURASI UNDANGAN DIGITAL
 * Silakan ubah variabel di bawah ini untuk menyesuaikan isi undangan.
 */

export const WEDDING_DATA = {
  // Informasi Mempelai
  groom: {
    name: "Dilan",
    fullName: "Dilan Abdul Malik",
    father: "Bpk. Ayah Dilan",
    mother: "Ibu Bunda Dilan",
    instagram: "https://instagram.com/dilan",
    image: "https://picsum.photos/seed/groom/800/1200",
  },
  bride: {
    name: "Milea",
    fullName: "Milea Adnan Hussain",
    father: "Bpk. Ayah Milea",
    mother: "Ibu Bunda Milea",
    instagram: "https://instagram.com/milea",
    image: "https://picsum.photos/seed/bride/800/1200",
  },

  // Waktu Acara (Format: YYYY-MM-DDTHH:mm:ss)
  // Digunakan untuk Countdown dan Kalender
  eventDate: "2026-12-30T08:00:00", 
  eventDateEnd: "2026-12-30T20:00:00",
  
  // Format Kalender (YYYYMMDDTHHMMSSZ) - UTC
  calendarStart: "20261230T010000Z",
  calendarEnd: "20261230T130000Z",

  // Lokasi Acara
  location: {
    name: "Gedung Serbaguna Jakarta",
    address: "Jl. Sudirman No. 123, Jakarta Pusat",
    mapsUrl: "https://maps.google.com/?q=Gedung+Serbaguna+Jakarta",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.273867623!2d106.8271528!3d-6.2293867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e7d2d08d05%3A0x209a0944e9c0f497!2sGedung%20Serbaguna%20Jakarta!5e0!3m2!1sid!2sid!4v1712400000000!5m2!1sid!2sid",
  },

  // Informasi Tambahan
  quotes: "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang.",
  quotesSource: "QS. Ar-Rum: 21",

  // Rekening Hadiah Digital
  banks: [
    {
      bank: "BCA",
      number: "1234567890",
      owner: "Dilan Abdul Malik",
    },
    {
      bank: "Mandiri",
      number: "0987654321",
      owner: "Milea Adnan Hussain",
    },
  ],

  // Musik Latar (URL file audio)
  bgMusic: "https://archive.org/download/tiara-andini-arsy-widianto-lagu-pernikahan-kita-official-music-video_202604/Tiara%20Andini%2C%20Arsy%20Widianto%20-%20Lagu%20Pernikahan%20Kita%20(Official%20Music%20Video).mp3",

  // Galeri Foto
  gallery: [
    "https://picsum.photos/seed/wedding1/800/1200",
    "https://picsum.photos/seed/wedding2/800/1200",
    "https://picsum.photos/seed/wedding3/1200/800",
    "https://picsum.photos/seed/wedding4/800/1200",
    "https://picsum.photos/seed/wedding5/1200/800",
    "https://picsum.photos/seed/wedding6/800/1200",
  ],
};
