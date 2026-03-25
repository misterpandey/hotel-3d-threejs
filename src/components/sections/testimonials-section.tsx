"use client";

import useEmblaCarousel from "embla-carousel-react";
import { Star } from "lucide-react";
import { useEffect } from "react";
import { testimonials } from "@/lib/data";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { SectionHeading } from "@/components/shared/section-heading";

export function TestimonialsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    dragFree: false,
  });

  useEffect(() => {
    if (!emblaApi) return;

    const timer = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 3800);

    return () => {
      window.clearInterval(timer);
    };
  }, [emblaApi]);

  return (
    <section className="bg-black px-6 py-28 sm:px-12">
      <div className="mx-auto max-w-7xl space-y-14">
        <SectionHeading
          eyebrow="Guest Voices"
          title="Stories from discerning travelers around the world"
          description="Aurelia is remembered for emotional detail, precision service, and spaces that feel cinematic yet intimate."
        />

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="min-w-0 flex-[0_0_100%] md:flex-[0_0_52%] xl:flex-[0_0_38%]"
              >
                <article className="h-full rounded-3xl border border-white/12 bg-white/7 p-6 backdrop-blur-xl">
                  <div className="mb-4 flex gap-1 text-amber-200">
                    {Array.from({ length: item.rating }).map((_, index) => (
                      <Star
                        key={`${item.id}-${index}`}
                        className="h-4 w-4 fill-current"
                      />
                    ))}
                  </div>
                  <p className="text-lg leading-relaxed text-zinc-100">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <Avatar className="h-12 w-12 border border-white/15">
                      <AvatarImage src={item.avatar} alt={item.guestName} />
                      <AvatarFallback>
                        {item.guestName.slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-white">{item.guestName}</p>
                      <p className="text-sm text-zinc-400">{item.role}</p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
