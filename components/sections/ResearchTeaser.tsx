"use client";

import { useLayoutEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { RESEARCH_AREAS, STATS } from "@/data/content";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ResearchTeaser() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Stats counter banner
      gsap.from(".stats-banner", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: ".stats-banner", start: "top 85%" },
      });

      // Animate stat numbers counting up
      const counters = gsap.utils.toArray<HTMLElement>(".stat-number");
      counters.forEach((el) => {
        const target = parseInt(el.dataset.target || "0", 10);
        const isYear = target > 1000;
        gsap.fromTo(
          el,
          { textContent: isYear ? "2018" : "0" },
          {
            textContent: target,
            duration: isYear ? 1.2 : 1.8,
            ease: "power2.out",
            snap: { textContent: 1 },
            scrollTrigger: { trigger: ".stats-banner", start: "top 80%" },
          }
        );
      });

      // Heading
      gsap.from(".research-label", {
        y: 20, opacity: 0, duration: 0.6, ease: "power3.out",
        scrollTrigger: { trigger: ".research-label", start: "top 88%" },
      });
      gsap.from(".research-heading-word", {
        y: 50, opacity: 0, rotateX: 20, stagger: 0.07, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: ".research-heading", start: "top 85%" },
      });

      // Area cards — fan in from corners
      const areaCards = gsap.utils.toArray<HTMLElement>(".research-area-card");
      const origins = [
        { x: -60, y: 40 },
        { x: -30, y: 50 },
        { x: 30, y: 50 },
        { x: 60, y: 40 },
      ];
      areaCards.forEach((card, i) => {
        gsap.from(card, {
          x: origins[i]?.x ?? 0,
          y: origins[i]?.y ?? 40,
          opacity: 0,
          rotate: i % 2 === 0 ? -3 : 3,
          duration: 0.75,
          ease: "power3.out",
          delay: i * 0.1,
          scrollTrigger: { trigger: ".research-areas-grid", start: "top 82%" },
        });
      });
    }, sectionRef);

    return () => { try { ctx.revert(); } catch (_) {} };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-36 overflow-hidden">
      {/* Top divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-[#2563eb]/30 to-transparent" />
      <div className="absolute top-1/2 right-0 w-72 h-72 rounded-full bg-[#2563eb]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats banner */}
        <div className="stats-banner glass-card rounded-2xl p-8 mb-18 mb-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map((stat) => (
            <div key={stat.label} className="group">
              <p className="font-heading text-3xl sm:text-4xl font-extrabold gradient-text mb-1">
                <span
                  className="stat-number"
                  data-target={stat.value}
                >
                  {stat.value}
                </span>
                {stat.suffix}
              </p>
              <p className="text-sm text-[#64748b]">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <span className="research-label inline-block px-3 py-1 mb-5 text-xs font-semibold text-[#2563eb] border border-[rgba(37,99,235,0.3)] bg-[rgba(37,99,235,0.05)] rounded-full uppercase tracking-widest">
              Research
            </span>
            <h2 className="research-heading font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white">
              {["Advancing", "the"].map((w, i) => (
                <span key={i} className="split-word mr-[0.22em]">
                  <span className="split-word-inner research-heading-word">{w}</span>
                </span>
              ))}
              <br />
              <span className="split-word">
                <span className="split-word-inner research-heading-word gradient-text">
                  frontier
                </span>
              </span>
            </h2>
          </div>
          <Link
            href="/research"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#94a3b8] hover:text-white border border-[rgba(37,99,235,0.2)] hover:border-[#2563eb] px-5 py-2.5 rounded-xl transition-all duration-200 hover:bg-[rgba(37,99,235,0.08)] self-start"
          >
            All Publications
            <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Research area cards — fan in */}
        <div className="research-areas-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {RESEARCH_AREAS.map((area) => (
            <div
              key={area.id}
              className="research-area-card group glass-card rounded-2xl p-5 hover:scale-[1.02] transition-all duration-300 cursor-default"
              style={{ borderColor: `${area.color}30` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className="font-heading text-3xl font-extrabold"
                  style={{ color: area.color }}
                >
                  {area.count}
                </div>
                <span className="text-[10px] text-[#475569] uppercase tracking-wider">papers</span>
              </div>

              <div
                className="w-6 h-0.5 rounded-full mb-3 group-hover:w-full transition-all duration-500"
                style={{ backgroundColor: area.color }}
              />

              <h3 className="font-heading text-sm font-bold text-white mb-2">{area.title}</h3>
              <p className="text-xs text-[#64748b] leading-relaxed mb-4 font-light">{area.description}</p>

              <div className="flex flex-col gap-1.5">
                {area.topics.slice(0, 3).map((topic) => (
                  <div key={topic} className="flex items-center gap-1.5">
                    <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: area.color }} />
                    <span className="text-xs text-[#64748b]">{topic}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
