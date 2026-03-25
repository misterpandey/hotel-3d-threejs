"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { galleryItems } from "@/lib/data";
import type { GalleryItem } from "@/types";
import { SectionHeading } from "@/components/shared/section-heading";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

const ratioClass: Record<GalleryItem["ratio"], string> = {
  portrait: "row-span-2",
  landscape: "col-span-2",
  square: "",
};

export function GallerySection() {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="bg-black px-6 py-28 sm:px-12">
      <div className="mx-auto max-w-7xl space-y-14">
        <SectionHeading
          eyebrow="Experience"
          title="A curated visual diary from sunrise rituals to midnight elegance"
          description="Discover immersive spaces through cinematic moments, candid guest stories, and architecture in motion."
        />

        <div className="relative overflow-hidden rounded-3xl border border-white/10">
          <video
            className="h-[38vh] w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            src="https://player.vimeo.com/progressive_redirect/playback/849042129/rendition/720p/file.mp4?loc=external&signature=03fbd33ccce66de9398f423b6da0ca5489a96f14ec3f5dca8c9d4cd30f8139ef"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/20 to-transparent p-8">
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-300">
              Evening Story
            </p>
            <p className="mt-3 max-w-xl font-heading text-4xl leading-tight text-white">
              Sunset aperitivo, private terrace jazz, and starlit shoreline
              dining.
            </p>
          </div>
        </div>

        <div className="grid auto-rows-[170px] grid-cols-2 gap-4 md:grid-cols-4">
          {galleryItems.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06, duration: 0.55 }}
              onClick={() => setActiveItem(item)}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 ${ratioClass[item.ratio]}`}
            >
              {item.type === "image" ? (
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <video
                  src={item.src}
                  className="h-full w-full object-cover"
                  muted
                  loop
                  autoPlay
                  playsInline
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent p-4 text-left">
                <p className="text-sm text-zinc-100">{item.title}</p>
                {item.type === "video" ? (
                  <span className="mt-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                    <Play className="h-4 w-4 text-white" />
                  </span>
                ) : null}
              </div>
            </motion.button>
          ))}
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.32em] text-zinc-400">
            Social Highlights
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-3 md:grid-cols-6">
            {galleryItems.map((item) => (
              <button
                key={`social-${item.id}`}
                onClick={() => setActiveItem(item)}
                type="button"
                className="relative aspect-square overflow-hidden rounded-xl border border-white/10"
              >
                {item.type === "image" ? (
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <video
                    src={item.src}
                    className="h-full w-full object-cover"
                    muted
                    playsInline
                    loop
                    autoPlay
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <Dialog open={!!activeItem} onOpenChange={() => setActiveItem(null)}>
        <DialogContent className="max-w-4xl border-white/15 bg-black/95 text-white">
          <DialogTitle className="font-heading text-2xl">
            {activeItem?.title}
          </DialogTitle>
          <div className="relative mt-2 aspect-video overflow-hidden rounded-2xl border border-white/15">
            {activeItem?.type === "image" ? (
              <Image
                src={activeItem.src}
                alt={activeItem.title}
                fill
                className="object-cover"
              />
            ) : (
              <video
                src={activeItem?.src}
                className="h-full w-full object-cover"
                controls
                autoPlay
                playsInline
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
