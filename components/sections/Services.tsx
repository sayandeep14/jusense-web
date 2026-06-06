"use client";

import { useLayoutEffect, useRef } from "react";
import { Brain, Radar, Cpu, ChevronRight } from "lucide-react";
import Link from "next/link";
import { SERVICES } from "@/data/content";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ICONS = { Brain, Radar, Cpu };

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Section label + heading reveal
      gsap.from(".services-label", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".services-label",
          start: "top 88%",
        },
      });

      // Split heading words
      gsap.from(".services-heading-word", {
        y: 50,
        opacity: 0,
        rotateX: 20,
        stagger: 0.08,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".services-heading",
          start: "top 85%",
        },
      });

      gsap.from(".services-subtext", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".services-subtext",
          start: "top 88%",
        },
      });

      // Cards stagger in with 3D flip
      gsap.from(".service-card", {
        y: 70,
        opacity: 0,
        rotateX: 18,
        transformOrigin: "top center",
        stagger: 0.15,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 80%",
        },
      });

      // CTA link
      gsap.from(".services-cta", {
        y: 16,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".services-cta",
          start: "top 90%",
        },
      });
    }, sectionRef);

    return () => { try { ctx.revert(); } catch (_) {} };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-36 overflow-hidden"
    >
      {/* Top divider glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-[#2563eb]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-18 mb-16">
          <span className="services-label inline-block px-3 py-1 mb-5 text-xs font-semibold text-[#06b6d4] border border-[rgba(6,182,212,0.3)] bg-[rgba(6,182,212,0.05)] rounded-full uppercase tracking-widest">
            What We Do
          </span>
          <h2 className="services-heading font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-5">
            {["In", "the", "Spotlight"].map((w, i) => (
              <span key={i} className="split-word mr-[0.22em]">
                <span className="split-word-inner services-heading-word">
                  {w === "Spotlight" ? (
                    <span className="gradient-text">{w}</span>
                  ) : (
                    w
                  )}
                </span>
              </span>
            ))}
          </h2>
          <p className="services-subtext text-[#94a3b8] text-lg max-w-xl mx-auto font-light">
            Three core capability pillars powering our solutions across AI,
            drone operations, and autonomous systems.
          </p>
        </div>

        {/* Service cards */}
        <div className="services-grid grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.icon as keyof typeof ICONS];
            return (
              <div
                key={service.id}
                className="service-card group relative glass-card rounded-2xl p-7 hover:scale-[1.02] transition-transform duration-500 cursor-default"
                style={{ borderColor: `${service.color}30` }}
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    boxShadow: `0 0 50px ${service.glowColor}, inset 0 0 30px ${service.glowColor}20`,
                  }}
                />

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: `${service.color}18`,
                    border: `1px solid ${service.color}35`,
                  }}
                >
                  <Icon size={21} style={{ color: service.color }} />
                </div>

                <p
                  className="text-[10px] font-bold uppercase tracking-[0.15em] mb-2"
                  style={{ color: service.color }}
                >
                  {service.subtitle}
                </p>
                <h3 className="font-heading text-xl font-bold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-[#94a3b8] text-sm leading-relaxed mb-6 font-light">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-center gap-2.5 text-sm text-[#64748b] group-hover:text-[#94a3b8] transition-colors"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: service.color }}
                      />
                      {cap}
                    </li>
                  ))}
                </ul>

                {/* Bottom accent */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, ${service.color}, transparent)` }}
                />
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="services-cta text-center mt-20">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#2563eb] hover:text-[#06b6d4] transition-colors group"
          >
            Explore all Products & Services
            <ChevronRight
              size={15}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
