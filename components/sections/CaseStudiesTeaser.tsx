"use client";

import { useLayoutEffect, useRef } from "react";
import { ArrowUpRight, Calendar, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { CASE_STUDIES } from "@/data/content";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CaseStudiesTeaser() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Left column entrance
      gsap.from(".cs-label", {
        y: 20, opacity: 0, duration: 0.6, ease: "power3.out",
        scrollTrigger: { trigger: ".cs-label", start: "top 88%" },
      });
      gsap.from(".cs-heading-word", {
        y: 50, opacity: 0, rotateX: 20, stagger: 0.08, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: ".cs-heading", start: "top 85%" },
      });
      gsap.from(".cs-desc", {
        y: 18, opacity: 0, duration: 0.6, ease: "power3.out",
        scrollTrigger: { trigger: ".cs-desc", start: "top 88%" },
      });
      gsap.from(".cs-link", {
        y: 14, opacity: 0, duration: 0.5, ease: "power3.out",
        scrollTrigger: { trigger: ".cs-link", start: "top 90%" },
      });

      // Each case study card — slide in from right as it enters viewport
      const cards = gsap.utils.toArray<HTMLElement>(".cs-card");
      cards.forEach((card, i) => {
        gsap.from(card, {
          x: 60,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 82%",
          },
          delay: i * 0.05,
        });
      });

      // Progress bar — animate width as each card enters
      const bars = gsap.utils.toArray<HTMLElement>(".cs-progress-bar");
      cards.forEach((card, i) => {
        if (!bars[i]) return;
        gsap.to(bars[i], {
          scaleX: 1,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 70%",
          },
        });
      });
    }, sectionRef);

    return () => { try { ctx.revert(); } catch (_) {} };
  }, []);

  return (
    <div ref={sectionRef} className="relative py-24 lg:py-36">
      {/* Top divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-[#7c3aed]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

          {/* ── Left: sticky heading ── */}
          <div className="lg:w-[380px] flex-shrink-0">
            <div className="lg:sticky lg:top-28">
              <span className="cs-label inline-block px-3 py-1 mb-5 text-xs font-semibold text-[#7c3aed] border border-[rgba(124,58,237,0.3)] bg-[rgba(124,58,237,0.05)] rounded-full uppercase tracking-widest">
                Case Studies
              </span>

              <h2 className="cs-heading font-heading text-4xl sm:text-5xl font-extrabold text-white mb-5 leading-tight">
                {["Real", "problems."].map((w, i) => (
                  <span key={i} className="split-word mr-[0.2em]">
                    <span className="split-word-inner cs-heading-word">{w}</span>
                  </span>
                ))}
                <br />
                {["Real", "solutions."].map((w, i) => (
                  <span key={i} className="split-word mr-[0.2em]">
                    <span
                      className={`split-word-inner cs-heading-word ${i === 1 ? "text-[#7c3aed]" : ""}`}
                    >
                      {w}
                    </span>
                  </span>
                ))}
              </h2>

              <p className="cs-desc text-[#94a3b8] leading-relaxed mb-8 font-light text-sm">
                Deployed AI and drone systems solving genuine challenges in
                infrastructure, forestry, and public safety.
              </p>

              <Link
                href="/casestudy"
                className="cs-link inline-flex items-center gap-2 text-sm font-medium text-[#7c3aed] hover:text-white border border-[rgba(124,58,237,0.3)] hover:border-[#7c3aed] hover:bg-[rgba(124,58,237,0.08)] px-5 py-2.5 rounded-xl transition-all duration-200"
              >
                All Case Studies <ArrowUpRight size={14} />
              </Link>

              {/* Progress indicators */}
              <div className="flex flex-col gap-3 mt-10">
                {CASE_STUDIES.map((cs, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="flex-1 h-px bg-[#1e293b] overflow-hidden rounded-full">
                      <div
                        className="cs-progress-bar h-full rounded-full origin-left"
                        style={{ backgroundColor: cs.color, transform: "scaleX(0)" }}
                      />
                    </div>
                    <span
                      className="font-mono text-[10px] w-16 shrink-0"
                      style={{ color: cs.color }}
                    >
                      {cs.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: cards, vertically stacked ── */}
          <div className="flex-1 flex flex-col gap-6">
            {CASE_STUDIES.map((cs, index) => (
              <div
                key={cs.id}
                className="cs-card glass-card rounded-2xl overflow-hidden"
                style={{ borderColor: `${cs.color}35` }}
              >
                {/* Accent stripe */}
                <div
                  className="h-0.5"
                  style={{ background: `linear-gradient(90deg, ${cs.color}, transparent 60%)` }}
                />

                <div className="p-7 lg:p-8">
                  {/* Title + date row */}
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className="px-2.5 py-1 text-sm font-bold rounded-lg font-mono tracking-wider"
                      style={{ backgroundColor: `${cs.color}15`, color: cs.color }}
                    >
                      {cs.title}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-[#475569]">
                      <Calendar size={10} />
                      {cs.date}
                    </span>
                    <span className="ml-auto font-mono text-xs text-[#1e293b]">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-white mb-3">
                    {cs.subtitle}
                  </h3>
                  <p className="text-sm text-[#94a3b8] leading-relaxed mb-5 font-light">
                    {cs.description}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-5">
                    {/* Tech pills */}
                    <div className="flex flex-wrap gap-2 flex-1">
                      {cs.technologies.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 text-xs border rounded-lg"
                          style={{
                            backgroundColor: `${cs.color}10`,
                            color: cs.color,
                            borderColor: `${cs.color}30`,
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Outcomes */}
                    <ul className="flex-1 space-y-2">
                      {cs.outcomes.slice(0, 2).map((o) => (
                        <li key={o} className="flex items-start gap-2">
                          <CheckCircle2
                            size={12}
                            className="flex-shrink-0 mt-0.5"
                            style={{ color: cs.color }}
                          />
                          <span className="text-xs text-[#64748b]">{o}</span>
                        </li>
                      ))}
                    </ul>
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
