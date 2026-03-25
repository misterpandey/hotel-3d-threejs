"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let parallaxRegistered = false;

export function useGsapParallax<T extends HTMLElement>() {
  const scopeRef = useRef<T | null>(null);

  useLayoutEffect(() => {
    if (!scopeRef.current) return;

    if (!parallaxRegistered) {
      gsap.registerPlugin(ScrollTrigger);
      parallaxRegistered = true;
    }

    const context = gsap.context(() => {
      const layers = gsap.utils.toArray<HTMLElement>("[data-parallax-layer]");

      layers.forEach((layer) => {
        const amount = Number(layer.dataset.parallaxLayer || 40);

        gsap.fromTo(
          layer,
          { y: -amount },
          {
            y: amount,
            ease: "none",
            scrollTrigger: {
              trigger: layer,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    }, scopeRef);

    return () => {
      context.revert();
    };
  }, []);

  return scopeRef;
}
