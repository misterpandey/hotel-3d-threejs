import dynamic from "next/dynamic";
import { Car, Navigation, PlaneTakeoff } from "lucide-react";
import { attractions } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";

const LocationMap = dynamic(
  () =>
    import("@/components/sections/location-map").then((mod) => mod.LocationMap),
  {
    ssr: false,
    loading: () => (
      <div className="h-[360px] animate-pulse rounded-3xl bg-black/40" />
    ),
  },
);

export function LocationSection() {
  return (
    <section className="bg-zinc-950 px-6 py-28 sm:px-12">
      <div className="mx-auto max-w-7xl space-y-14">
        <SectionHeading
          eyebrow="Location"
          title="At the crossroads of coastline elegance and city energy"
          description="Stay minutes away from iconic districts, art corridors, and the Riviera waterfront with seamless travel options."
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <LocationMap />

          <div className="space-y-4 rounded-3xl border border-white/12 bg-white/6 p-6 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">
              Nearby Attractions
            </p>
            {attractions.map((attraction) => (
              <div
                key={attraction.id}
                className="rounded-2xl border border-white/10 bg-black/35 p-4"
              >
                <p className="text-lg text-white">{attraction.name}</p>
                <p className="mt-1 text-sm text-zinc-300">
                  {attraction.distance} · {attraction.travelTime}
                </p>
              </div>
            ))}

            <div className="grid gap-3 pt-3 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-black/40 p-3 text-center text-xs text-zinc-200">
                <PlaneTakeoff className="mx-auto mb-2 h-4 w-4 text-amber-200" />
                35 min airport transfer
              </div>
              <div className="rounded-xl border border-white/10 bg-black/40 p-3 text-center text-xs text-zinc-200">
                <Car className="mx-auto mb-2 h-4 w-4 text-amber-200" />
                Chauffeur fleet on request
              </div>
              <div className="rounded-xl border border-white/10 bg-black/40 p-3 text-center text-xs text-zinc-200">
                <Navigation className="mx-auto mb-2 h-4 w-4 text-amber-200" />
                Live route assistance
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
