"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "@/data/content";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Products() {
  // outerRef  — tall wrapper that provides the vertical scroll distance
  const outerRef = useRef<HTMLDivElement>(null);
  // stickyRef — position:sticky container that stays in view
  const stickyRef = useRef<HTMLDivElement>(null);
  // trackRef  — flex row that slides horizontally (transform only, no DOM move)
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Heading entrance
      gsap.from(".products-label", {
        y: 20, opacity: 0, duration: 0.6, ease: "power3.out",
        scrollTrigger: { trigger: ".products-label", start: "top 88%" },
      });
      gsap.from(".products-heading-word", {
        y: 50, opacity: 0, rotateX: 20, stagger: 0.07, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: ".products-heading", start: "top 85%" },
      });

      const setup = () => {
        const outer = outerRef.current;
        const track = trackRef.current;
        if (!outer || !track) return;

        const slideDistance = track.scrollWidth - window.innerWidth;
        if (slideDistance <= 0) return;

        // Give the outer wrapper enough height to scroll through the cards
        outer.style.height = `calc(100vh + ${slideDistance}px)`;

        // Drive translateX from scroll position — NO pin, NO DOM mutation
        gsap.to(track, {
          x: -slideDistance,
          ease: "none",
          scrollTrigger: {
            trigger: outer,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.1,
            invalidateOnRefresh: true,
            onRefresh: () => {
              const d = track.scrollWidth - window.innerWidth;
              if (d > 0) outer.style.height = `calc(100vh + ${d}px)`;
            },
          },
        });
      };

      requestAnimationFrame(() => setTimeout(setup, 60));
    });

    return () => { try { ctx.revert(); } catch (_) {} };
  }, []);

  return (
    /*
     * outerRef — height set by JS; provides vertical scroll distance.
     * No overflow:hidden here; the sticky child handles clipping.
     */
    <div ref={outerRef} className="relative bg-[#0a0a0f]">
      {/* Top divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px
                      bg-gradient-to-r from-transparent via-[#06b6d4]/30 to-transparent" />

      {/*
       * stickyRef — CSS position:sticky (NOT GSAP pin).
       * React owns this DOM node; GSAP never moves it.
       */}
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen overflow-hidden flex flex-col"
      >
        {/* ── Header ─────────────────────────────────────────────── */}
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 lg:pt-32 pb-8 flex-shrink-0">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <span className="products-label inline-block px-3 py-1 mb-5 text-xs font-semibold
                               text-[#2563eb] border border-[rgba(37,99,235,0.3)]
                               bg-[rgba(37,99,235,0.05)] rounded-full uppercase tracking-widest">
                Our Products
              </span>
              <h2 className="products-heading font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white">
                {["Solutions", "built", "for"].map((w, i) => (
                  <span key={i} className="split-word mr-[0.22em]">
                    <span className="split-word-inner products-heading-word">{w}</span>
                  </span>
                ))}{" "}
                <span className="split-word">
                  <span className="split-word-inner products-heading-word gradient-text">impact</span>
                </span>
              </h2>
            </div>
            <Link
              href="/products"
              className="self-start lg:self-auto inline-flex items-center gap-2 text-sm font-medium
                         text-[#94a3b8] hover:text-white border border-[rgba(37,99,235,0.2)]
                         hover:border-[#2563eb] px-5 py-2.5 rounded-xl transition-all
                         hover:bg-[rgba(37,99,235,0.08)]"
            >
              All Products <ArrowUpRight size={14} />
            </Link>
          </div>
          <p className="mt-4 text-xs text-[#475569] flex items-center gap-1.5">
            <span className="inline-block w-4 h-px bg-[#475569]" />
            Scroll to explore
          </p>
        </div>

        {/* ── Horizontal track ───────────────────────────────────── */}
        {/* overflow:hidden here clips the sliding cards */}
        <div className="flex-1 overflow-hidden flex items-center">
          <div
            ref={trackRef}
            className="flex gap-5 will-change-transform flex-shrink-0"
            style={{
              paddingLeft: "max(1rem, calc((100vw - 80rem) / 2 + 1rem))",
              paddingRight: "8vw",
            }}
          >
            {PRODUCTS.map((product, idx) => (
              <div
                key={product.id}
                className="product-card group glass-card rounded-2xl p-7 flex-shrink-0
                           w-[320px] sm:w-[360px] lg:w-[400px]
                           hover:scale-[1.015] transition-transform duration-500 cursor-default"
                style={{ borderColor: `${product.color}35` }}
              >
                {/* Color top bar */}
                <div
                  className="h-0.5 w-10 rounded-full mb-6 transition-all duration-500 group-hover:w-full"
                  style={{ backgroundColor: product.color }}
                />

                <span className="font-mono text-xs text-[#1e293b] mb-4 block">
                  0{idx + 1}
                </span>

                <h3
                  className="font-mono text-2xl font-bold tracking-tight mb-1"
                  style={{ color: product.color }}
                >
                  {product.name}
                </h3>
                <p className="text-[10px] text-[#64748b] uppercase tracking-widest font-semibold mb-5">
                  {product.tagline}
                </p>
                <p className="text-[#94a3b8] text-sm leading-relaxed mb-6 font-light">
                  {product.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {product.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs font-mono rounded-lg"
                      style={{ backgroundColor: `${product.color}12`, color: product.color }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <span className="text-xs text-[#475569]">Since {product.releaseDate}</span>
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center
                               opacity-0 group-hover:opacity-100 transition-all
                               scale-90 group-hover:scale-100"
                    style={{ backgroundColor: `${product.color}20` }}
                  >
                    <ArrowUpRight size={14} style={{ color: product.color }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
