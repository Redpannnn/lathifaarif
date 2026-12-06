"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ASSET, MAPS_URL } from "@/lib/config";
import CoverSlide from "./CoverSlide";
import VideoSlide from "./VideoSlide";
import ImageSlide from "./ImageSlide";
import CountdownSlide from "./CountdownSlide";
import EventSlide from "./EventSlide";
import GalleryGiftSlide from "./GalleryGiftSlide";
import RsvpSlide from "./RsvpSlide";
import MusicToggle from "./MusicToggle";

/**
 * Urutan slide:
 *  1. Cover (SLIDE1P2.mp4) — fixed overlay, hilang permanen setelah dibuka
 *  2. SLIDE2P2-2.mp4 — pembuka, musik auto-play mulai di sini
 *  3. SLIDE3P2.mp4 — kartu ayat QS. Ar-Rum: 21
 *  4. SLIDE4P2.jpg — the groom & the bride
 *  5. SLIDE5P2.mp4 — counting days + countdown di border atas (1 layar penuh)
 *  6. SLIDE6P2.jpg — akad & resepsi (1 layar penuh)
 *  7. BG.jpg — our gallery + wedding gift
 *  8. BG.jpg — RSVP & ucapan
 *  9. SLIDE9P2.jpg — penutup
 *
 * Dari slide 2 sampai akhir cukup di-scroll ke bawah.
 */
export default function Invitation() {
  const searchParams = useSearchParams();
  const code = (searchParams.get("to") ?? searchParams.get("nama") ?? "").trim();

  const [opened, setOpened] = useState(false);
  // Nama tamu hasil lookup (null = belum/belum perlu lookup)
  const [resolvedName, setResolvedName] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Nama default: literal dari URL ?to=..., atau "Tamu Undangan"
  const literalName = code
    ? decodeURIComponent(code).replace(/\+/g, " ")
    : "Tamu Undangan";
  const guestName = resolvedName ?? literalName;

  // Resolusi nama tamu: /?to=<kode> → cek ke database guest manager.
  // Kalau kode tidak terdaftar → tetap pakai literal dari URL.
  useEffect(() => {
    if (!code) return;
    let alive = true;
    fetch(`/api/guests/lookup?code=${encodeURIComponent(code.toLowerCase())}`)
      .then((r) => r.json())
      .then((data: { name?: string | null }) => {
        if (alive) setResolvedName(data?.name ?? literalName);
      })
      .catch(() => {
        if (alive) setResolvedName(literalName);
      });
    return () => {
      alive = false;
    };
  }, [code, literalName]);

  // Kunci scroll selama cover terbuka
  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  // Matiin scroll restoration bawaan browser (Chrome menyimpan posisi
  // scroll terakhir — misal pas lo terakhir tes di slide 6 — lalu
  // "melepas"-nya begitu body bisa di-scroll lagi → loncat slide).
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);

  // Begitu undangan dibuka, PAKSA mulai dari paling atas (slide 2).
  // Dipanggil lagi di sini karena saat handleOpen jalan, konten slide
  // belum tentu sudah ter-mount di DOM.
  useEffect(() => {
    if (opened) window.scrollTo(0, 0);
  }, [opened]);

  const startMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.65;
    audio.loop = true;
    audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  };

  const handleOpen = () => {
    // Nonaktifkan restore scroll SEBELUM body di-unlock, biar browser
    // tidak melempar posisi ke slide terakhir yang pernah dibuka.
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    setOpened(true);
    window.scrollTo(0, 0);
    startMusic(); // user gesture dari tombol → autoplay diizinkan browser
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="min-h-svh w-full bg-[#2b1218]">
      {/* Musik latar — mulai saat tombol Buka diklik (masuk slide 2) */}
      <audio ref={audioRef} src={ASSET.music} loop preload="auto" />

      {!opened && <CoverSlide guestName={guestName} onOpen={handleOpen} />}

      {opened && (
        <main className="relative mx-auto w-full max-w-[480px] shadow-[0_0_80px_rgba(0,0,0,0.55)]">
          {/* Slide 2 — pembuka QS. Ar-Rum: 21 */}
          <VideoSlide src={ASSET.opening} />

          {/* Slide 3 — kartu ayat (ukuran page ngikutin ukuran gambar) */}
          <ImageSlide
            src={ASSET.quote}
            alt="Ayat suci QS. Ar-Rum: 21"
            imgWidth={1080}
            imgHeight={1070}
          />

          {/* Slide 4 — the groom & the bride */}
          <ImageSlide
            src={ASSET.couple}
            alt="Maestro & Farida"
            imgWidth={1080}
            imgHeight={1920}
          />

          {/* Slide 5 — 1 layar penuh ponsel */}
          <section className="relative h-svh w-full overflow-hidden">
            <CountdownSlide />
          </section>

          {/* Slide 6 — 1 layar penuh ponsel */}
          <section className="relative h-svh w-full overflow-hidden">
            <EventSlide
              src={ASSET.event}
              alt="Akad nikah dan resepsi"
              imgWidth={1080}
              imgHeight={2420}
              buttons={[
                {
                  event: "Akad Nikah",
                  href: MAPS_URL,
                  topPercent: 43.6,
                  leftPercent: 48.7,
                },
                {
                  event: "Resepsi",
                  href: MAPS_URL,
                  topPercent: 91.1,
                  leftPercent: 49.8,
                },
              ]}
            />
          </section>

          {/* Slide 7 — our gallery + wedding gift */}
          <GalleryGiftSlide />

          {/* Slide 8 — RSVP & ucapan */}
          <RsvpSlide guestName={guestName} />

          {/* Slide 9 — penutup (eager + dimensi di-reserve biar tidak hilang) */}
          <ImageSlide
            src={ASSET.closing}
            alt="Terima kasih"
            imgWidth={1080}
            imgHeight={1920}
            eager
          />
        </main>
      )}

      {opened && <MusicToggle playing={playing} onToggle={toggleMusic} />}
    </div>
  );
}
