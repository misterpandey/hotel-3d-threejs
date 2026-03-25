"use client";

import { motion } from "framer-motion";
import { useCallback } from "react";
import { timeline } from "@/lib/data";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";
import { useGsapParallax } from "@/hooks/use-gsap-parallax";
import { SectionHeading } from "@/components/shared/section-heading";

export function AboutSection() {
  const scopeRef = useGsapReveal<HTMLElement>();
  const parallaxRef = useGsapParallax<HTMLElement>();

  const setSectionRef = useCallback(
    (node: HTMLElement | null) => {
      scopeRef.current = node;
      parallaxRef.current = node;
    },
    [parallaxRef, scopeRef],
  );

  return (
    <section
      id="about"
      ref={setSectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-black via-zinc-950 to-black px-6 py-28 sm:px-12"
    >
      <div
        data-parallax-layer="50"
        className="pointer-events-none absolute -left-20 top-28 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"
      />
      <div
        data-parallax-layer="35"
        className="pointer-events-none absolute -right-24 bottom-20 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl"
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(192,148,72,0.18),transparent_38%)]" />

      <div className="relative mx-auto max-w-7xl space-y-14">
        <SectionHeading
          eyebrow="The House Story"
          title="An Architectural Chronicle of Quiet Opulence"
          description="Designed as a living gallery, Aurelia combines contemporary silhouettes, artisan craft, and a service culture shaped around emotional detail."
        />

        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <motion.div
            data-reveal
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl border border-white/15 bg-white/8 p-8 backdrop-blur-xl"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-zinc-400">
              Our Promise
            </p>
            <p className="mt-5 text-xl leading-relaxed text-zinc-100">
              Every guest journey is curated as a sequence of sensory moments:
              arrival scents, tailored lighting scenes, culinary rhythm, and
              concierge orchestration aligned to personal intent.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-zinc-300">
              <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                <p className="text-2xl font-semibold text-amber-200">24/7</p>
                Concierge and in-suite butler service
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                <p className="text-2xl font-semibold text-amber-200">12k+</p>
                Returning guests across our global network
              </div>
            </div>
          </motion.div>

          <div className="space-y-5">
            {timeline.map((item, index) => (
              <div
                key={item.year}
                data-reveal
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 px-5 py-5 backdrop-blur-md"
              >
                <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-amber-300/80 to-transparent" />
                <div className="pl-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">
                    {item.year}
                  </p>
                  <h3 className="mt-2 font-heading text-2xl text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-300">
                    {item.description}
                  </p>
                </div>
                <span className="absolute right-4 top-4 text-xs text-zinc-500">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
