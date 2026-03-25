"use client";

import dynamic from "next/dynamic";
import { Dumbbell, Sparkles, UtensilsCrossed, Waves } from "lucide-react";
import { motion } from "framer-motion";
import { amenities } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";

const AmenityMiniCanvas = dynamic(
  () =>
    import("@/components/3d/amenity-mini-canvas").then(
      (mod) => mod.AmenityMiniCanvas,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="h-36 w-full animate-pulse rounded-2xl bg-black/40" />
    ),
  },
);

const iconMap = {
  sparkles: Sparkles,
  waves: Waves,
  dumbbell: Dumbbell,
  utensils: UtensilsCrossed,
};

export function AmenitiesSection() {
  return (
    <section id="amenities" className="bg-zinc-950 px-6 py-28 sm:px-12">
      <div className="mx-auto max-w-7xl space-y-14">
        <SectionHeading
          eyebrow="Amenities"
          title="Wellness, cuisine, and recreation in sculpted spaces"
          description="Each amenity blends atmosphere, technology, and service choreography designed for deep comfort and delight."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {amenities.map((amenity, index) => {
            const Icon = iconMap[amenity.icon];
            return (
              <motion.article
                key={amenity.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.7 }}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
              >
                <div className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 p-3 text-amber-200">
                  <Icon className="h-5 w-5" />
                </div>
                <AmenityMiniCanvas type={amenity.id} />
                <h3 className="mt-4 font-heading text-2xl text-white">
                  {amenity.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {amenity.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
