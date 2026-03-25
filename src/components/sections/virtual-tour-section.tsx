"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const VirtualTourCanvas = dynamic(
  () =>
    import("@/components/3d/virtual-tour-canvas").then(
      (mod) => mod.VirtualTourCanvas,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="h-[70vh] w-full animate-pulse rounded-3xl bg-black/45" />
    ),
  },
);

export function VirtualTourSection() {
  const [enabled, setEnabled] = useState(false);

  return (
    <section className="bg-zinc-950 px-6 pb-10 pt-16 sm:px-12">
      <div className="mx-auto max-w-7xl rounded-3xl border border-white/12 bg-gradient-to-r from-black to-zinc-900 p-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">
              Bonus Feature
            </p>
            <h3 className="mt-2 font-heading text-3xl text-white">
              Virtual Tour Mode
            </h3>
            <p className="mt-2 max-w-2xl text-sm text-zinc-300">
              Enter an immersive walkthrough preview. Click inside the scene to
              capture cursor and use your mouse to look around.
            </p>
          </div>
          <Button
            onClick={() => setEnabled((prev) => !prev)}
            className="rounded-full bg-amber-300 px-6 text-black hover:bg-amber-200"
          >
            {enabled ? "Close Tour" : "Launch Tour"}
          </Button>
        </div>

        {enabled ? (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6"
          >
            <VirtualTourCanvas />
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
