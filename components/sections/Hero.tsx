"use client";

import { useEffect, useLayoutEffect, useRef, useState, useCallback } from "react";
import { ChevronDown, Sparkles } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

const WORDS = ["AI", "Drones", "IoT", "Data"];
const TYPE_SPEED = 80;   // ms per char typed
const ERASE_SPEED = 45;  // ms per char erased
const PAUSE_AFTER_TYPE = 1600; // ms to hold the full word
const PAUSE_AFTER_ERASE = 300; // ms before typing next word

function useTypewriter(words: string[]) {
  const [display, setDisplay] = useState(words[0]);
  const [wordIdx, setWordIdx] = useState(0);
  const [phase, setPhase] = useState<"typing" | "pausing" | "erasing" | "switching">("pausing");

  useEffect(() => {
    const word = words[wordIdx];

    if (phase === "typing") {
      if (display.length === word.length) {
        setPhase("pausing");
        return;
      }
      const t = setTimeout(() => setDisplay(word.slice(0, display.length + 1)), TYPE_SPEED);
      return () => clearTimeout(t);
    }

    if (phase === "pausing") {
      const t = setTimeout(() => setPhase("erasing"), PAUSE_AFTER_TYPE);
      return () => clearTimeout(t);
    }

    if (phase === "erasing") {
      if (display.length === 0) {
        setPhase("switching");
        return;
      }
      const t = setTimeout(() => setDisplay(display.slice(0, -1)), ERASE_SPEED);
      return () => clearTimeout(t);
    }

    if (phase === "switching") {
      const nextIdx = (wordIdx + 1) % words.length;
      const t = setTimeout(() => {
        setWordIdx(nextIdx);
        setDisplay("");
        setPhase("typing");
      }, PAUSE_AFTER_ERASE);
      return () => clearTimeout(t);
    }
  }, [display, phase, wordIdx, words]);

  return display;
}

function SplitHeading({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span key={i} className={`split-word mr-[0.22em] ${className ?? ""}`}>
          <span className="split-word-inner hero-word">{word}</span>
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  const typewriterText = useTypewriter(WORDS);
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / rect.height));
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useLayoutEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.35 });

      tl.from(".hero-badge", {
        y: 20, opacity: 0, duration: 0.65, ease: "power3.out",
      })
        .from(".hero-word", {
          y: 64, opacity: 0, rotateX: 20,
          stagger: 0.055, duration: 0.75, ease: "power3.out",
        }, "-=0.4")
        .from(".hero-desc", {
          y: 20, opacity: 0, duration: 0.6, ease: "power3.out",
        }, "-=0.45")
        .from(".hero-cta", {
          y: 16, opacity: 0, duration: 0.5, ease: "power3.out",
        }, "-=0.35")
        .from(".hero-stats", {
          y: 16, opacity: 0, duration: 0.5, ease: "power3.out",
        }, "-=0.25");

      // Text parallax on scroll
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          gsap.set(textRef.current, {
            y: self.progress * -70,
            opacity: 1 - self.progress * 1.5,
          });
        },
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "12% top",
        scrub: true,
        onUpdate: (self) => {
          gsap.set(".hero-scroll-hint", { opacity: 1 - self.progress * 4 });
        },
      });
    }, sectionRef);

    return () => { try { ctx.revert(); } catch (_) {} };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="hero-section relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Full-width 3D canvas */}
      <div className="absolute inset-0 pointer-events-none">
        <HeroScene scrollProgress={scrollProgress} />
      </div>

      {/* Gradient overlays — unified background feel */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-[#0a0a0f]/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/20 via-transparent to-[#0a0a0f]/50" />
      </div>

      {/* Grid — only over the text side */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(37,99,235,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.04) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
          maskImage: "linear-gradient(to right, black 35%, transparent 70%)",
          WebkitMaskImage: "linear-gradient(to right, black 35%, transparent 70%)",
        }}
      />

      {/* Text */}
      <div
        ref={textRef}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-20"
      >
        <div className="max-w-[580px]">
          {/* Badge */}
          <div className="hero-badge inline-flex items-center gap-2 px-3 py-1.5 mb-8 rounded-full border border-[rgba(37,99,235,0.35)] bg-[rgba(37,99,235,0.08)] text-xs font-medium text-[#06b6d4] backdrop-blur-sm">
            <Sparkles size={11} />
            #AIForSocialGood &mdash; Jadavpur University
          </div>

          {/* Hero headline — Plus Jakarta Sans, controlled size */}
          <h1
            className="font-display text-[2.6rem] sm:text-[3.2rem] lg:text-[3.8rem] font-bold leading-[1.12] tracking-[-0.02em] text-white mb-6"
            style={{ fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif" }}
          >
            <SplitHeading text="Solving real" />
            <br />
            <SplitHeading text="problems with" />
            <br />
            {/* Typewriter word */}
            <span className="hero-accent inline-flex items-center gap-0">
              <span className="gradient-text text-glow">{typewriterText}</span>
              <span
                className="inline-block w-[3px] h-[0.85em] ml-1 rounded-sm bg-[#06b6d4] align-middle"
                style={{ animation: "cursor-blink 1s step-end infinite" }}
              />
            </span>
          </h1>

          <p className="hero-desc text-[#94a3b8] text-base sm:text-lg leading-relaxed mb-10 font-light max-w-md">
            JUSense Technologies brings AI, drone surveying, and IoT together
            to tackle real-world challenges — from road infrastructure to forest
            management.
          </p>

          <div className="hero-cta flex flex-col sm:flex-row gap-4">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#2563eb] rounded-xl hover:bg-[#1d4ed8] transition-all duration-200 hover:shadow-[0_0_30px_rgba(37,99,235,0.55)]"
            >
              Explore Products & Services
            </Link>
            <Link
              href="/casestudy"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium text-[#94a3b8] border border-[rgba(37,99,235,0.3)] rounded-xl hover:text-white hover:border-[#2563eb] hover:bg-[rgba(37,99,235,0.08)] transition-all duration-200 backdrop-blur-sm"
            >
              View Case Studies
            </Link>
          </div>

          <div className="hero-stats mt-12 flex gap-10 border-t border-[rgba(37,99,235,0.12)] pt-8">
            {[
              { value: "80+", label: "Research Papers" },
              { value: "4", label: "Live Products" },
              { value: "JU", label: "Founded at" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-2xl font-bold gradient-text">{stat.value}</p>
                <p className="text-xs text-[#475569] mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero-scroll-hint absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#475569]">
        <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <ChevronDown size={14} className="animate-bounce" />
      </div>
    </section>
  );
}
