"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, CheckCircle2, Mail } from "lucide-react";
import { CASE_STUDIES } from "@/data/content";

export default function CaseStudyPage() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 grid-bg" ref={heroRef}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-[#7c3aed]/8 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-3 py-1 mb-5 text-xs font-semibold text-[#7c3aed] border border-[rgba(124,58,237,0.3)] bg-[rgba(124,58,237,0.05)] rounded-full uppercase tracking-widest">
              Case Studies
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Technology deployed.{" "}
              <span className="text-[#7c3aed]">Problems solved.</span>
            </h1>
            <p className="text-[#94a3b8] text-xl leading-relaxed">
              Every project here represents a real challenge tackled with AI,
              computer vision, and drone technology — tested and validated in
              the field.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {CASE_STUDIES.map((cs, index) => (
            <CaseStudyCard key={cs.id} cs={cs} index={index} />
          ))}
        </div>
      </section>

      {/* Dataset request */}
      <section className="py-16 border-t border-[rgba(37,99,235,0.1)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-card rounded-2xl p-8">
            <Mail size={28} className="text-[#2563eb] mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">
              Interested in our datasets?
            </h3>
            <p className="text-[#94a3b8] text-sm mb-6">
              Send a request from your official or academic email with the
              subject line <strong className="text-white">&ldquo;Dataset Request&rdquo;</strong>.
            </p>
            <a
              href="mailto:jusenseresearch@gmail.com?subject=Dataset Request"
              className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-[#2563eb] rounded-xl hover:bg-[#1d4ed8] transition-colors"
            >
              <Mail size={14} />
              jusenseresearch@gmail.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

function CaseStudyCard({
  cs,
  index,
}: {
  cs: (typeof CASE_STUDIES)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass-card rounded-3xl overflow-hidden"
      style={{ borderColor: `${cs.color}30` }}
    >
      {/* Color accent top bar */}
      <div className="h-1" style={{ background: `linear-gradient(90deg, ${cs.color}, transparent)` }} />

      <div className="p-8 lg:p-10">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Left */}
          <div className="lg:w-1/2">
            <div className="flex items-center gap-3 mb-4">
              <span
                className="px-3 py-1 text-sm font-bold rounded-lg font-mono tracking-wider"
                style={{ backgroundColor: `${cs.color}15`, color: cs.color }}
              >
                {cs.title}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-[#475569]">
                <Calendar size={12} />
                {cs.date}
              </span>
            </div>

            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              {cs.subtitle}
            </h2>
            <p className="text-[#94a3b8] leading-relaxed mb-6">{cs.description}</p>

            <div>
              <p className="text-xs text-[#475569] uppercase tracking-wider mb-3">Technologies</p>
              <div className="flex flex-wrap gap-2">
                {cs.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 text-xs font-medium border rounded-lg"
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
            </div>
          </div>

          {/* Right: outcomes */}
          <div className="lg:w-1/2">
            <p className="text-xs text-[#475569] uppercase tracking-wider mb-5">Key Outcomes</p>
            <ul className="space-y-4">
              {cs.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-3">
                  <CheckCircle2
                    size={16}
                    className="flex-shrink-0 mt-0.5"
                    style={{ color: cs.color }}
                  />
                  <span className="text-[#94a3b8] text-sm leading-relaxed">
                    {outcome}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-[rgba(37,99,235,0.1)]">
              <p className="text-xs text-[#475569] mb-2">Contact for this project</p>
              <a
                href={`mailto:${cs.contact}`}
                className="text-sm text-[#06b6d4] hover:text-[#2563eb] transition-colors"
              >
                {cs.contact}
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
