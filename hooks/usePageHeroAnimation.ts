import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function usePageHeroAnimation() {
  const ref = useRef<HTMLElement | HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 });
      tl.from(".page-label", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      })
        .from(
          ".page-title-word",
          {
            y: 60,
            opacity: 0,
            rotateX: 20,
            stagger: 0.07,
            duration: 0.75,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .from(
          ".page-desc",
          { y: 20, opacity: 0, duration: 0.5, ease: "power3.out" },
          "-=0.35"
        );
    }, ref);

    return () => ctx.revert();
  }, []);

  return ref;
}

export function useScrollReveal(selector: string, options?: gsap.TweenVars & { start?: string }) {
  useLayoutEffect(() => {
    const els = gsap.utils.toArray<HTMLElement>(selector);
    els.forEach((el, i) => {
      gsap.from(el, {
        y: 40,
        opacity: 0,
        duration: 0.65,
        ease: "power3.out",
        delay: i * 0.06,
        scrollTrigger: {
          trigger: el,
          start: options?.start ?? "top 88%",
        },
        ...options,
      });
    });
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [selector, options]);
}
