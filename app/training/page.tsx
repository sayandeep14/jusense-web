"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2, Mail, Calendar, GraduationCap, Zap } from "lucide-react";
import { TRAINING } from "@/data/content";
import Link from "next/link";

export default function TrainingPage() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-20 lg:py-32 grid-bg overflow-hidden" ref={heroRef}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-[#06b6d4]/8 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-[#2563eb]/8 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full border border-[rgba(6,182,212,0.3)] bg-[rgba(6,182,212,0.08)] text-xs font-semibold text-[#06b6d4]">
                <Zap size={12} />
                Now Open — 2025 Program
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                {TRAINING.title}
              </h1>
              <p className="text-[#94a3b8] text-xl leading-relaxed mb-10">
                {TRAINING.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={`mailto:${TRAINING.contact}?subject=Summer Training 2025 Application`}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#2563eb] rounded-xl hover:bg-[#1d4ed8] transition-all duration-200 hover:shadow-[0_0_30px_rgba(37,99,235,0.5)]"
                >
                  <Mail size={14} />
                  Apply Now
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#94a3b8] border border-[rgba(37,99,235,0.3)] rounded-xl hover:text-white hover:border-[#2563eb] hover:bg-[rgba(37,99,235,0.08)] transition-all duration-200"
                >
                  Ask a Question
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Program highlights */}
            <div className="lg:col-span-2">
              <HighlightsCard />
            </div>

            {/* Quick info */}
            <div className="space-y-5">
              <InfoCard
                icon={Calendar}
                label="Duration"
                value={TRAINING.duration}
                color="#2563eb"
              />
              <InfoCard
                icon={GraduationCap}
                label="Certificate"
                value="JUSense Technologies"
                color="#06b6d4"
              />
              <InfoCard
                icon={Mail}
                label="Apply via"
                value={TRAINING.contact}
                color="#7c3aed"
                href={`mailto:${TRAINING.contact}?subject=Summer Training 2025 Application`}
              />
            </div>
          </div>

          {/* What you'll work on */}
          <div className="mt-14 glass-card rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-2">What you&apos;ll work on</h2>
            <p className="text-[#94a3b8] text-sm mb-8">
              Trainees work alongside JUSense researchers on active projects across
              three primary domains:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Drone Technology",
                  items: ["Drone hardware assembly", "Flight controller programming", "AI model deployment on edge devices"],
                  color: "#2563eb",
                },
                {
                  title: "AI & Machine Learning",
                  items: ["Computer vision pipelines", "Model training & fine-tuning", "Real-time inference systems"],
                  color: "#06b6d4",
                },
                {
                  title: "IoT & Data Systems",
                  items: ["Sensor integration", "Cloud data pipelines", "Participatory sensing applications"],
                  color: "#7c3aed",
                },
              ].map((domain) => (
                <div key={domain.title} className="group">
                  <div
                    className="w-1 h-6 rounded-full mb-4"
                    style={{ backgroundColor: domain.color }}
                  />
                  <h3 className="text-sm font-semibold text-white mb-3">{domain.title}</h3>
                  <ul className="space-y-2">
                    {domain.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-[#64748b]">
                        <div className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: domain.color }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function HighlightsCard() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="glass-card rounded-2xl p-8"
    >
      <h2 className="text-2xl font-bold text-white mb-6">Program Highlights</h2>
      <ul className="space-y-5">
        {TRAINING.highlights.map((highlight, i) => (
          <motion.li
            key={highlight}
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="flex items-start gap-4"
          >
            <div className="w-7 h-7 rounded-lg bg-[rgba(37,99,235,0.15)] flex items-center justify-center flex-shrink-0">
              <CheckCircle2 size={14} className="text-[#2563eb]" />
            </div>
            <p className="text-[#94a3b8] text-sm leading-relaxed pt-1">{highlight}</p>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

function InfoCard({
  icon: Icon,
  label,
  value,
  color,
  href,
}: {
  icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>;
  label: string;
  value: string;
  color: string;
  href?: string;
}) {
  return (
    <div className="glass-card rounded-xl p-5 flex items-center gap-4">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: `${color}15` }}
      >
        <Icon size={16} style={{ color }} />
      </div>
      <div>
        <p className="text-xs text-[#475569] mb-0.5">{label}</p>
        {href ? (
          <a href={href} className="text-sm font-medium text-[#94a3b8] hover:text-white transition-colors">
            {value}
          </a>
        ) : (
          <p className="text-sm font-medium text-white">{value}</p>
        )}
      </div>
    </div>
  );
}
