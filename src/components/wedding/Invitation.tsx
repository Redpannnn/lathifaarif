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

export default function Invitation() {
  const searchParams = useSearchParams();
  const code = (searchParams.get("to") ?? searchParams.get("nama") ?? "").trim();

  const [opened, setOpened] = useState(false);
  const [resolvedName, setResolvedName] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const literalName = code
    ? decodeURIComponent(code).replace(/\+/g, " ")
    : "Tamu Undangan";
  const guestName = resolvedName ?? literalName;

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

  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);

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
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    setOpened(true);
    window.scrollTo(0, 0);
    startMusic();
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
      <audio ref={audioRef} src={ASSET.music} loop preload="auto" />

      {!opened && <CoverSlide guestName={guestName} onOpen={handleOpen} />}

      {opened && (
        <main className="relative mx-auto w-full max-w-[480px] snap-y snap-mandatory shadow-[0_0_80px_rgba(0,0,0,0.55)]">
          {/* Slide 2 */}
          <div className="snap-start">
            <VideoSlide src={ASSET.opening} />
          </div>

          {/* Slide 3 */}
          <div className="snap-start">
            <ImageSlide
              src={ASSET.quote}
              alt="Ayat suci QS. Ar-Rum: 21"
              imgWidth={1080}
              imgHeight={1920}
            />
          </div>

          {/* Slide 4 */}
          <div className="snap-start">
            <ImageSlide
              src={ASSET.couple}
              alt="Maestro & Farida"
              imgWidth={1080}
              imgHeight={1920}
            />
          </div>

          {/* Slide 5 */}
          <div className="snap-start">
            <CountdownSlide />
          </div>

          {/* Slide 6 */}
          <div className="snap-start">
            <EventSlide
              src={ASSET.event}
              alt="Akad nikah dan resepsi"
              imgWidth={1080}
              imgHeight={1920}
              buttons={[
                {
                  event: "Akad Nikah",
                  href: MAPS_URL,
                  topPercent: 37.2,
                  leftPercent: 48.7,
                  scale: 0.65,
                },
                {
                  event: "Resepsi",
                  href: MAPS_URL,
                  topPercent: 84.5,
                  leftPercent: 49.8,
                  scale: 0.65,
                },
              ]}
            />
          </div>

          {/* Slide 7 */}
          <div className="snap-start">
            <GalleryGiftSlide />
          </div>

          {/* Slide 8 */}
          <div className="snap-start">
            <RsvpSlide guestName={guestName} />
          </div>

          {/* Slide 9 */}
          <div className="snap-start">
            <ImageSlide
              src={ASSET.closing}
              alt="Terima kasih"
              imgWidth={1080}
              imgHeight={1920}
              eager
            />
          </div>
        </main>
      )}

      {opened && <MusicToggle playing={playing} onToggle={toggleMusic} />}
    </div>
  );
}
