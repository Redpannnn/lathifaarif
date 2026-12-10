"use client";

import { MapPin } from "lucide-react";

type MapButton = {
  /** Posisi vertikal PUSAT tombol, dalam persen tinggi gambar */
  topPercent: number;
  /** Posisi horizontal PUSAT tombol, dalam persen lebar gambar */
  leftPercent?: number;
  /** Skala ukuran tombol (1 = normal, 0.8 = lebih kecil, 1.2 = lebih besar) */
  scale?: number;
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
 * Slide 6 — kartu akad nikah & resepsi.
 * Mengikuti tinggi natural gambar agar proporsi dan posisi tombol
 * berbasis persen tetap sesuai dengan ukuran aset.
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
        loading="eager"
        width={imgWidth}
        height={imgHeight}
        className="block h-auto w-full select-none"
        draggable={false}
      />

      {buttons.map((btn) => {
        const buttonScale = btn.scale ?? 1;

        return (
          <a
            key={btn.event}
            href={btn.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Lihat lokasi ${btn.event} di Google Maps`}
            className="absolute flex items-center gap-1.5 rounded-full border border-[#9d5c63]/25 bg-white/85 px-3 py-1.5 text-[11px] font-semibold leading-none text-[#9d5c63] shadow-md shadow-[#9d5c63]/15 backdrop-blur-sm transition-colors duration-200 hover:bg-[#9d5c63] hover:text-white active:opacity-90"
            style={{
              top: `${btn.topPercent}%`,
              left: `${btn.leftPercent ?? 50}%`,
              transform: `translate(-50%, -50%) scale(${buttonScale})`,
              transformOrigin: "center center",
            }}
          >
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
            Lihat Lokasi
          </a>
        );
      })}
    </section>
  );
}
