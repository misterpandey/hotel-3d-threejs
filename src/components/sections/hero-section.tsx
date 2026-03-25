"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useRef, useState } from "react";
import { brand } from "@/lib/data";

const HeroCanvas = dynamic(
  () => import("@/components/3d/hero-canvas").then((mod) => mod.HeroCanvas),
  {
    ssr: false,
    loading: () => <div className="h-full w-full animate-pulse bg-black/50" />,
  },
);

export function HeroSection() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggleAmbient = async () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
      return;
    }

    try {
      await audioRef.current.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-black pt-24"
    >
      <div className="absolute inset-0">
        <HeroCanvas />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(199,157,83,0.22),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(60,112,160,0.2),transparent_40%)]" />

      <div className="relative z-10 mx-auto flex min-h-[88vh] w-[92%] max-w-7xl flex-col justify-end pb-20">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, ease: "easeOut" }}
          className="max-w-3xl space-y-8"
        >
          <p className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-amber-100">
            Riviera Signature Luxury
          </p>

          <h1 className="font-heading text-5xl leading-[0.95] text-white sm:text-7xl lg:text-8xl">
            {brand.name}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-zinc-200 sm:text-lg">
            {brand.tagLine}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#booking"
              className="inline-flex h-12 items-center justify-center rounded-full bg-amber-300 px-8 text-sm font-medium text-black transition-colors hover:bg-amber-200"
            >
              Reserve Your Escape
            </a>
            <a
              href="#gallery"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/35 bg-black/25 px-8 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Explore The Experience
            </a>
            <button
              type="button"
              onClick={toggleAmbient}
              className="pointer-events-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/35 bg-black/25 text-white transition-colors hover:bg-white/10"
              aria-label="Toggle ambient sound"
            >
              {playing ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </button>
          </div>
        </motion.div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            { label: "Oceanfront Suites", value: "42" },
            { label: "Michelin-level Dining", value: "3" },
            { label: "Years of Legacy", value: "28" },
          ].map((metric) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-white/15 bg-white/8 px-4 py-4 backdrop-blur-xl"
            >
              <p className="text-3xl font-semibold text-amber-200">
                {metric.value}
              </p>
              <p className="text-sm text-zinc-300">{metric.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <audio
        ref={audioRef}
        loop
        preload="none"
        src="https://cdn.pixabay.com/download/audio/2022/08/02/audio_884fe92ec5.mp3?filename=atmospheric-ambient-11195.mp3"
      />
    </section>
  );
}
