"use client";

import { MapPin } from "lucide-react";

type MapButton = {
  /** Posisi vertikal PUSAT tombol, dalam persen tinggi gambar */
  topPercent: number;
  /** Posisi horizontal PUSAT tombol, dalam persen lebar gambar */
  leftPercent?: number;
  /** Link Google Maps */
  href: string;
  /** Nama acara — dipakai buat screen reader */
  event: string;
};

type EventSlideProps = {
  src: string;
  alt: string;
  /** Dimensi asli gambar — biar ruang di-reserve sebelum gambar selesai load */
  imgWidth?: number;
  imgHeight?: number;
  buttons: MapButton[];
};

/**
 * Slide 6 — kartu akad nikah & resepsi (gambar SLIDE6P4.jpg).
 * Sama seperti ImageSlide, tapi ada tombol Google Maps kecil
 * yang menumpuk di bawah alamat masing-masing acara.
 *
 * Posisi tombol pakai persen terhadap ukuran gambar asli
 * (1080x2420), jadi ikut menskala mengikuti lebar layar.
 */
export default function EventSlide({
  src,
  alt,
  imgWidth,
  imgHeight,
  buttons,
}: EventSlideProps) {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#fdf0f1]"
      aria-label={alt}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        width={imgWidth}
        height={imgHeight}
        className="block h-auto w-full select-none"
        draggable={false}
      />

      {buttons.map((btn) => (
        <a
          key={btn.event}
          href={btn.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Lihat lokasi ${btn.event} di Google Maps`}
          className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full border border-[#9d5c63]/25 bg-white/85 px-3 py-1.5 text-[11px] font-semibold leading-none text-[#9d5c63] shadow-md shadow-[#9d5c63]/15 backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-[#9d5c63] hover:text-white active:scale-95"
          style={{
            top: `${btn.topPercent}%`,
            left: `${btn.leftPercent ?? 50}%`,
          }}
        >
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
          Lihat Lokasi
        </a>
      ))}
    </section>
  );
}