"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function useGsapReveal<T extends HTMLElement>() {
  const scopeRef = useRef<T | null>(null);

  useLayoutEffect(() => {
    if (!scopeRef.current) {
      return;
    }

    if (!registered) {
      gsap.registerPlugin(ScrollTrigger);
      registered = true;
    }

    const context = gsap.context(() => {
      const targets = gsap.utils.toArray<HTMLElement>("[data-reveal]");

      gsap.set(targets, {
        y: 40,
        opacity: 0,
      });

      targets.forEach((target) => {
        gsap.to(target, {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: target,
            start: "top 82%",
            once: true,
          },
        });
      });
    }, scopeRef);

    return () => {
      context.revert();
    };
  }, []);

  return scopeRef;
}
