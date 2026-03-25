"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { formatCurrency } from "@/lib/booking";
import { rooms } from "@/lib/data";
import type { RoomCategory } from "@/types";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";

const RoomPreviewCanvas = dynamic(
  () =>
    import("@/components/3d/room-preview-canvas").then(
      (mod) => mod.RoomPreviewCanvas,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="h-72 w-full animate-pulse rounded-2xl bg-black/50" />
    ),
  },
);

const categories: Array<{ label: string; value: RoomCategory | "all" }> = [
  { label: "All", value: "all" },
  { label: "Luxury", value: "luxury" },
  { label: "Deluxe", value: "deluxe" },
  { label: "Suite", value: "suite" },
];

export function RoomsSection() {
  const [activeCategory, setActiveCategory] = useState<RoomCategory | "all">(
    "all",
  );
  const [activeRoomId, setActiveRoomId] = useState(rooms[0].id);

  const filteredRooms = useMemo(() => {
    if (activeCategory === "all") return rooms;
    return rooms.filter((room) => room.category === activeCategory);
  }, [activeCategory]);

  const activeRoom = useMemo(
    () => rooms.find((room) => room.id === activeRoomId) ?? rooms[0],
    [activeRoomId],
  );

  return (
    <section id="rooms" className="bg-black px-6 py-28 sm:px-12">
      <div className="mx-auto max-w-7xl space-y-14">
        <SectionHeading
          eyebrow="Rooms and Suites"
          title="Tailored sanctuaries crafted for every rhythm"
          description="Preview each category in interactive 3D and explore pricing with elevated service inclusions."
        />

        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category.value}
              type="button"
              onClick={() => setActiveCategory(category.value)}
              className={`rounded-full border px-5 py-2 text-sm transition-colors ${
                activeCategory === category.value
                  ? "border-amber-300 bg-amber-300 text-black"
                  : "border-white/20 bg-white/5 text-zinc-300 hover:bg-white/10"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="grid gap-7 lg:grid-cols-3">
          {filteredRooms.map((room) => (
            <motion.article
              key={room.id}
              whileHover={{ y: -8 }}
              className="overflow-hidden rounded-3xl border border-white/12 bg-white/6 p-5 backdrop-blur-xl"
            >
              <RoomPreviewCanvas category={room.category} />
              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-2xl text-white">
                    {room.name}
                  </h3>
                  <span className="text-sm text-amber-200">{room.size}</span>
                </div>
                <p className="text-sm text-zinc-300">{room.description}</p>
                <div className="flex items-center justify-between pt-3">
                  <p className="text-xl font-semibold text-white">
                    {formatCurrency(room.basePrice)}{" "}
                    <span className="text-xs text-zinc-400">/night</span>
                  </p>
                  <Button
                    onClick={() => setActiveRoomId(room.id)}
                    className="rounded-full bg-amber-300 text-black hover:bg-amber-200"
                  >
                    Inspect
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="grid gap-7 rounded-3xl border border-white/10 bg-gradient-to-r from-white/10 to-white/5 p-5 lg:grid-cols-[1.2fr_1fr]">
          <div className="grid grid-cols-2 gap-3">
            {activeRoom.images.map((image) => (
              <div
                key={image}
                className="relative aspect-[4/3] overflow-hidden rounded-2xl"
              >
                <Image
                  src={image}
                  alt={activeRoom.name}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            ))}
          </div>

          <div className="space-y-4 rounded-2xl border border-white/15 bg-black/45 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">
              Featured Walkthrough
            </p>
            <h4 className="font-heading text-3xl text-white">
              {activeRoom.name}
            </h4>
            <video
              src={activeRoom.video}
              controls
              muted
              playsInline
              className="h-52 w-full rounded-xl object-cover"
            />
            <p className="text-sm text-zinc-300">
              Occupancy: {activeRoom.occupancy}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
