"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  EyeOff,
  Gift,
  Heart,
  Image as ImageIcon,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ASSET, GALLERY_PHOTOS, GIFT_ADDRESS, GIFTS } from "@/lib/config";

/**
 * Slide 7 — Our Gallery + Wedding Gift.
 * Wallpaper BG.jpg.
 * Galeri: preview besar (tinggi ngikutin rasio asli foto) + tombol
 * panah kiri/kanan buat prev/next + thumbnail berjejer 1 baris
 * (klik thumbnail → ganti preview besar).
 * Gift: tulisan + tombol Hadiah yang bisa hide/unhide daftar rekening.
 */
export default function GalleryGiftSlide() {
  const [selected, setSelected] = useState(0);
  const [showGift, setShowGift] = useState(false);
  const thumbsRef = useRef<HTMLDivElement | null>(null);

  const total = GALLERY_PHOTOS.length;

  // Panah prev/next — muter balik ke foto terakhir/pertama di ujung
  const goToPrev = () => setSelected((i) => (i - 1 + total) % total);
  const goToNext = () => setSelected((i) => (i + 1) % total);

  // Pastikan thumbnail yang aktif kelihatan di strip
  // (berguna kalau jumlah foto lebih dari 5 → strip bisa di-scroll)
  useEffect(() => {
    const el = thumbsRef.current?.children[selected] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
  }, [selected]);

  const copyAccount = async (account: string, platform: string) => {
    try {
      await navigator.clipboard.writeText(account);
      toast.success(`Nomor ${platform} disalin`, { description: account });
    } catch {
      toast.error("Gagal menyalin nomor", { description: account });
    }
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(GIFT_ADDRESS);
      toast.success("Alamat kirim kado disalin", { description: GIFT_ADDRESS });
    } catch {
      toast.error("Gagal menyalin alamat", { description: GIFT_ADDRESS });
    }
  };

  return (
    <section
      className="relative w-full overflow-hidden"
      aria-label="Galeri dan hadiah"
    >
      {/* Wallpaper */}
      <img
        src={ASSET.wallpaper}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[#fdf0f1]/40" aria-hidden />

      <div className="relative z-10 mx-auto flex w-full max-w-[420px] flex-col gap-12 px-5 py-16">
        {/* ── Our Gallery ── */}
        <div>
          <header className="text-center">
            <p className="flex items-center justify-center gap-2 text-[11px] font-medium uppercase tracking-[0.3em] text-[#b58f96]">
              <ImageIcon className="h-3.5 w-3.5" aria-hidden />
              Our Gallery
            </p>
            <h2 className="mt-2 font-script text-4xl text-[#7d4653]">
              Momen Bahagia Kami
            </h2>
          </header>

          {/* Preview besar — ukuran ngikutin rasio asli foto */}
          <div className="relative mt-7 overflow-hidden rounded-[1.75rem] border-4 border-white/80 shadow-[0_18px_50px_rgba(125,70,83,0.25)]">
            {GALLERY_PHOTOS.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`Foto prewedding ${i + 1}`}
                loading="lazy"
                className={`block h-auto w-full select-none transition-opacity duration-500 ${
                  i === selected ? "animate-fade-in opacity-100" : "hidden"
                }`}
                draggable={false}
              />
            ))}

            {/* Tombol panah prev/next */}
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={goToPrev}
                  aria-label="Foto sebelumnya"
                  className="absolute left-2.5 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#9d5c63]/20 bg-white/85 text-[#9d5c63] shadow-md shadow-[#9d5c63]/20 backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:bg-[#9d5c63] hover:text-white active:scale-95"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Foto berikutnya"
                  className="absolute right-2.5 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#9d5c63]/20 bg-white/85 text-[#9d5c63] shadow-md shadow-[#9d5c63]/20 backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:bg-[#9d5c63] hover:text-white active:scale-95"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail kecil — 1 baris, kalau lebih dari 5 bisa di-scroll */}
          <div
            ref={thumbsRef}
            className="mt-4 flex gap-2.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label="Pilih foto galeri"
          >
            {GALLERY_PHOTOS.map((src, i) => (
              <button
                key={src}
                role="tab"
                aria-selected={i === selected}
                aria-label={`Lihat foto ${i + 1}`}
                onClick={() => setSelected(i)}
                className={`aspect-[636/954] w-[calc((100%-2.5rem)/5)] shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-200 hover:scale-[1.04] active:scale-95 ${
                  i === selected
                    ? "border-[#9d5c63] shadow-md shadow-[#9d5c63]/30"
                    : "border-white/70 opacity-80 hover:opacity-100"
                }`}
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full select-none object-cover"
                  draggable={false}
                />
              </button>
            ))}
          </div>
        </div>

        {/* ── Wedding Gift ── */}
        <div className="rounded-[2rem] border border-white/70 bg-white/80 px-6 py-10 text-center shadow-[0_20px_60px_rgba(125,70,83,0.22)] backdrop-blur-md">
          <header>
            <p className="flex items-center justify-center gap-2 text-[11px] font-medium uppercase tracking-[0.3em] text-[#b58f96]">
              <Gift className="h-3.5 w-3.5" aria-hidden />
              Wedding Gift
            </p>
          </header>

          <Button
            onClick={() => setShowGift((v) => !v)}
            aria-expanded={showGift}
            className="mt-7 gap-2 rounded-full bg-[#9d5c63] px-8 py-2.5 text-sm font-medium shadow-lg shadow-[#9d5c63]/30 hover:bg-[#8a4e55]"
          >
            {showGift ? (
              <EyeOff className="h-4 w-4" aria-hidden />
            ) : (
              <Gift className="h-4 w-4" aria-hidden />
            )}
            {showGift ? "Tutup Hadiah" : "Lihat Hadiah"}
          </Button>

          {/* Daftar rekening — bisa hide/unhide */}
          {showGift && (
            <>
              <ul className="animate-fade-in mt-6 space-y-3 text-left">
                {GIFTS.map((g, i) => (
                  <li
                    key={`${g.platform}-${i}`}
                    className="flex items-center gap-3 rounded-2xl border border-[#9d5c63]/20 bg-[#fdf4f5] px-4 py-3"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#9d5c63]/10 text-lg font-semibold text-[#9d5c63]">
                      {g.platform.slice(0, 1)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#b58f96]">
                        {g.platform}
                      </p>
                      <p className="truncate text-[15px] font-semibold tabular-nums text-[#7d4653]">
                        {g.account}
                      </p>
                      <p className="truncate text-xs text-[#7d4653]/70">
                        a.n. {g.holder}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label={`Salin nomor ${g.platform}`}
                      onClick={() => copyAccount(g.account, g.platform)}
                      className="h-9 w-9 shrink-0 rounded-full border-[#9d5c63]/30 text-[#9d5c63] hover:bg-[#9d5c63] hover:text-white"
                    >
                      <Copy className="h-4 w-4" aria-hidden />
                    </Button>
                  </li>
                ))}
              </ul>

              {/* Alamat kirim kado fisik (dari config GIFT_ADDRESS) */}
              {GIFT_ADDRESS && (
                <div className="animate-fade-in mt-4 flex items-start gap-3 rounded-2xl border border-[#9d5c63]/20 bg-[#fdf4f5] px-4 py-3 text-left">
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#b58f96]">
                      <MapPin className="h-3.5 w-3.5" aria-hidden />
                      Alamat Kirim Kado
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#7d4653]">
                      {GIFT_ADDRESS}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Salin alamat kirim kado"
                    onClick={copyAddress}
                    className="mt-0.5 h-9 w-9 shrink-0 rounded-full border-[#9d5c63]/30 text-[#9d5c63] hover:bg-[#9d5c63] hover:text-white"
                  >
                    <Copy className="h-4 w-4" aria-hidden />
                  </Button>
                </div>
              )}
            </>
          )}

          <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-[#b58f96]">
            <Heart className="h-3 w-3 fill-current" aria-hidden />
            Terima kasih atas kehadiran dan doa restunya
          </p>
        </div>
      </div>
    </section>
  );
}
