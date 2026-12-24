/**
 * ─────────────────────────────────────────────────────────────────
 *  Konfigurasi utama website undangan pernikahan
 *  The Wedding of Maestro & Farida
 * ─────────────────────────────────────────────────────────────────
 *
 *  Sebagian besar slide memakai jsDelivr CDN dari repo
 *  Redpannnn/aset-memoraa, sedangkan wallpaper, musik, dan galeri
 *  tetap memakai aset lokal di /public/assets/wedding.
 */
const BASE = "/assets/wedding";
const CDN_BASE =
  "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/LATHIFA-ARIF/Media";

export const ASSET = {
  /** Video cover (slide 1) — amplop */
  cover: `${CDN_BASE}/SLIDE11.mp4`,
  /** Video pembuka (slide 2) — QS. Ar-Rum: 21 */
  opening: `${CDN_BASE}/SLIDE22.mp4`,
  /** Kartu ayat (slide 3) */
  quote: `${CDN_BASE}/SLIDE33.jpg`,
  /** Kartu mempelai (slide 4) */
  couple: `${CDN_BASE}/SLIDE4NEWP2.jpg`,
  /** Video save the date (slide 5) — ada border/frame ornamental di atas */
  saveTheDate: `${CDN_BASE}/SLIDE55P2.mp4`,
  /** Kartu akad & resepsi (slide 6) */
  event: `${CDN_BASE}/SLIDE6DEAL.jpg`,
  /** Background galeri & gift (slide 7) + RSVP (slide 8) */
  wallpaper: `${BASE}/BGP2.jpg`,
  /** Kartu penutup (slide 9) */
  closing: `${CDN_BASE}/SLIDE99P2.jpg`,
  /** Lagu latar (auto play saat slide 2 dibuka) */
  music: "/music/ramysabry.mp3",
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
  couple: "Lathifa & Arif",
  monogram: "L & A",
  groomShort: "Arif",
  brideShort: "Lathifa",
  groomFull: "Muhammad Arif",
  brideFull: "Siti Lathifa",
  groomParents: "(Alm) Bapak Rodli & Ibu Lum'atut Durroh",
  brideParents: "(Alm) Bapak Muntari & Ibu Siti Sa'adah",
  /** Target countdown — akad nikah, Selasa 27 Juli 2027 pukul 09.00 WIB */
  dateISO: "2027-03-16T09:00:00+07:00",
  dateLabel: "Selasa, 16 Maret 2027",
  timeLabel: "Pukul 09.00 - Selesai",
  venue: "Rumah Mempelai Wanita",
  address:
    "Jl. Supriyadi, RT 10 RW O2, Ds. Margoagung, Kec. Sumberrejo, Kab. Bojonegoro, Jawa Timur",
};

/**
 * Daftar hadiah online.
 * Format: { platform, account, holder }
 */
export type Gift = {
  platform: string;
  account: string;
  holder: string;
};

export const GIFTS: Gift[] = [
  { platform: "BRI", account: "2218 0100 6379 505", holder: "Lathifa" },
  { platform: "ShopeePay", account: "085336942079", holder: "faaa.fa" },
  { platform: "DANA", account: "085336942079", holder: "Siti Latifatur Rohmah" },
  { platform: "OVO", account: "085336942079", holder: "Lathifa" },
  { platform: "Gopay", account: "089660040206", holder: "Lathifa" },
];

/** Alamat kirim kado fisik — tampil di bawah daftar rekening. */
export const GIFT_ADDRESS =
  "Jl. Supriyadi, RT 10, RW 02, Ds. Margoagung, Kec. Sumberrejo, Kab. Bojonegoro, Jawa Timur";

/**
 * Posisi area countdown di video SLIDE55.mp4 (1080x1920).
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
  numY: 33.5,
  /** Ukuran font angka relatif terhadap lebar video (fraksi) */
  numScale: 0.035,
  /** Ukuran font label relatif terhadap lebar video (fraksi) */
  labelScale: 0.026,
};

/** Posisi overlay di video cover SLIDE11.mp4 (1080x1920), dalam persen. */
export const COVER_BOX = {
  videoW: 1080,
  videoH: 1920,
  /** Pusat-y nama tamu (di bawah teks "Bapak/Ibu/Saudara/i" video) */
  nameY: 86.5,
  /** Pusat-y tombol Buka (di bawah amplop, di antara bunga) */
  buttonY: 70.5,
};
