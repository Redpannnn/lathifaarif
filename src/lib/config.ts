/**
 * ─────────────────────────────────────────────────────────────────
 *  Konfigurasi utama website undangan pernikahan
 *  The Wedding of Maestro & Farida
 * ─────────────────────────────────────────────────────────────────
 *
 *  Semua asset di-serve lokal dari /public/assets/wedding biar
 *  100% pasti jalan (link jsDelivr buat SLIDE-5.mp4 rusak karena
 *  limit ukuran package 50MB). Kalau mau balik ke CDN tinggal
 *  ganti string di bawah.
 */
const BASE = "/assets/wedding";

export const ASSET = {
  /** Video cover (slide 1) — amplop */
  cover: `${BASE}/SLIDE1P4.mp4`,
  /** Video pembuka (slide 2) — QS. Ar-Rum: 21 */
  opening: `${BASE}/SLIDE2P4.mp4`,
  /** Kartu ayat (slide 3) */
  quote: `${BASE}/SLIDE3P4.jpg`,
  /** Kartu mempelai (slide 4) */
  couple: `${BASE}/SLIDE4P4.jpg`,
  /** Video save the date (slide 5) — ada border/frame ornamental di atas */
  saveTheDate: `${BASE}/SLIDE5P4.mp4`,
  /** Kartu akad & resepsi (slide 6) */
  event: `${BASE}/SLIDE6P4.jpg`,
  /** Background galeri & gift (slide 7) + RSVP (slide 8) */
  wallpaper: `${BASE}/BG.jpg`,
  /** Kartu penutup (slide 9) */
  closing: `${BASE}/SLIDE9P4.jpg`,
  /** Lagu latar (auto play saat slide 2 dibuka) */
  music: "/music/mabroukalina.mp3",
};

/** Foto galeri (preview besar + thumbnail kecil). */
export const GALLERY_PHOTOS = [
  `${BASE}/P1P2.jpg`,
  `${BASE}/P2P2.jpg`,
  `${BASE}/P3P2.jpg`,
  `${BASE}/P4P2.jpg`,
  `${BASE}/P5P2.jpg`,
];

/** Link Google Maps lokasi acara (dipakai tombol di slide akad & resepsi). */
export const MAPS_URL = "https://maps.app.goo.gl/1wRjP8BxJYA4L5M96";

export const WEDDING = {
  couple: "Maestro & Farida",
  monogram: "M & F",
  groomShort: "Maestro",
  brideShort: "Farida",
  groomFull: "Maestro Ade Pratama",
  brideFull: "Farida Septiani",
  groomParents: "Bapak Arif & Ibu Dewi",
  brideParents: "Bapak Anto & Ibu Umi",
  /** Target countdown — akad nikah, Selasa 27 Juli 2027 pukul 09.00 WIB */
  dateISO: "2027-07-27T09:00:00+07:00",
  dateLabel: "Selasa, 27 Juli 2027",
  timeLabel: "Pukul 09.00 - Selesai",
  venue: "Rumah Mempelai Wanita",
  address: "Watukebo, Wongsorejo, Banyuwangi",
};

/**
 * Daftar hadiah online — GANTI dengan rekening asli kalian.
 * Format: { platform, account, holder }
 * Opsional: address → alamat kirim kado, tampil di bawah "a.n."
 * (kalau rekeningnya nggak mau dikasih alamat, address-nya nggak usah diisi)
 */
export type Gift = {
  platform: string;
  account: string;
  holder: string;
  address?: string;
};

export const GIFTS: Gift[] = [
  { platform: "BCA", account: "1234567890", holder: "Maestro Ade Pratama" },
  {
    platform: "Mandiri",
    account: "0987654321",
    holder: "Farida Septiani",
    address:
      "Jl. Supriyadi RT 10 RW 02, Ds. Margoagung, Kec. Sumberrejo, Kab. Bojonegoro, Jawa Timur",
  },
  {
    platform: "DANA",
    account: "0812xxxxxxx",
    holder: "Farida Septiani",
    address:
      "Jl. Supriyadi RT 10 RW 02, Ds. Margoagung, Kec. Sumberrejo, Kab. Bojonegoro, Jawa Timur",
  },
];

/**
 * Posisi area countdown di video SLIDE-5.mp4 (1080x1920).
 * Diukur dari frame video: border ornamental di atas,
 * area dalam border kira-kira x 20–80%, y 20–40%.
 * Semua nilai dalam persen terhadap ukuran natural video.
 */
export const COUNTDOWN_BOX = {
  videoW: 1080,
  videoH: 1920,
  /** Pusat-x tiap kotak (4 kotak: Hari, Jam, Menit, Detik) */
  centersX: [27.4, 42.5, 57.6, 72.6],
  /** Pusat-y keseluruhan blok countdown (angka + label) */
  numY: 31.5,
  /** Ukuran font angka relatif terhadap lebar video (fraksi) */
  numScale: 0.055,
  /** Ukuran font label relatif terhadap lebar video (fraksi) */
  labelScale: 0.026,
};

/** Posisi overlay di video cover SLIDE-1.mp4 (1080x1920), dalam persen. */
export const COVER_BOX = {
  videoW: 1080,
  videoH: 1920,
  /** Pusat-y nama tamu (di bawah teks "Bapak/Ibu/Saudara/i" video) */
  nameY: 86.5,
  /** Pusat-y tombol Buka (di bawah amplop, di antara bunga) */
  buttonY: 70.5,
};
