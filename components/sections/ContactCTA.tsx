"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { Mail, ArrowRight } from "lucide-react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ContactCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Scale + fade reveal for the CTA card
      gsap.from(".cta-card", {
        scale: 0.88,
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".cta-card", start: "top 85%" },
      });

      // Inner elements stagger
      gsap.from(".cta-icon", {
        scale: 0, opacity: 0, duration: 0.5, ease: "back.out(1.7)",
        scrollTrigger: { trigger: ".cta-card", start: "top 80%" },
      });
      gsap.from(".cta-heading-word", {
        y: 40, opacity: 0, rotateX: 15, stagger: 0.06, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: ".cta-card", start: "top 78%" },
        delay: 0.1,
      });
      gsap.from(".cta-desc", {
        y: 20, opacity: 0, duration: 0.5, ease: "power3.out",
        scrollTrigger: { trigger: ".cta-card", start: "top 76%" },
        delay: 0.2,
      });
      gsap.from(".cta-actions", {
        y: 16, opacity: 0, duration: 0.5, ease: "power3.out",
        scrollTrigger: { trigger: ".cta-card", start: "top 74%" },
        delay: 0.3,
      });

      // Glow pulse
      gsap.to(".cta-glow", {
        opacity: 0.7,
        scale: 1.05,
        duration: 2,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        scrollTrigger: { trigger: ".cta-card", start: "top 85%" },
      });
    }, sectionRef);

    return () => { try { ctx.revert(); } catch (_) {} };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-36 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-[#2563eb]/30 to-transparent" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="cta-card glass-card rounded-3xl p-10 lg:p-16 relative overflow-hidden">
          {/* Animated background glow */}
          <div className="cta-glow absolute inset-0 bg-gradient-to-br from-[#2563eb]/12 via-transparent to-[#06b6d4]/8 pointer-events-none rounded-3xl opacity-50" />
          <div className="absolute inset-0 rounded-3xl border border-[rgba(37,99,235,0.2)] pointer-events-none" />

          <div className="relative">
            <div className="cta-icon w-14 h-14 rounded-2xl bg-[rgba(37,99,235,0.15)] border border-[rgba(37,99,235,0.3)] flex items-center justify-center mx-auto mb-7">
              <Mail size={24} className="text-[#2563eb]" />
            </div>

            <h2 className="cta-heading font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
              {["Let's", "build", "something"].map((w, i) => (
                <span key={i} className="split-word mr-[0.22em]">
                  <span className="split-word-inner cta-heading-word">{w}</span>
                </span>
              ))}
              <br />
              <span className="split-word">
                <span className="split-word-inner cta-heading-word gradient-text">meaningful</span>
              </span>
            </h2>

            <p className="cta-desc text-[#94a3b8] text-lg max-w-xl mx-auto mb-10 font-light">
              Whether you&apos;re a researcher, a business, or a student —
              JUSense is open to collaboration, partnerships, and internships.
            </p>

            <div className="cta-actions flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-white bg-[#2563eb] rounded-xl hover:bg-[#1d4ed8] transition-all duration-200 hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] group"
              >
                Get in Touch
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
              <a
                href="mailto:hello@jusense.org"
                className="text-sm text-[#94a3b8] hover:text-[#06b6d4] transition-colors"
              >
                hello@jusense.org
              </a>
            </div>

            <p className="mt-7 text-xs text-[#475569]">
              Typical response within 2 working days
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
