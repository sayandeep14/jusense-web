"use client";

import { useLayoutEffect, useRef } from "react";
import { Brain, Radar, Cpu, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICES, PRODUCTS } from "@/data/content";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ICONS = { Brain, Radar, Cpu };

type LucideIcon = React.ComponentType<{ size?: number; style?: React.CSSProperties; className?: string }>;

export default function ProductsPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });
      tl.from(".page-label", { y: 20, opacity: 0, duration: 0.6, ease: "power3.out" })
        .from(".page-title-word", { y: 60, opacity: 0, rotateX: 20, stagger: 0.07, duration: 0.75, ease: "power3.out" }, "-=0.35")
        .from(".page-desc", { y: 20, opacity: 0, duration: 0.5, ease: "power3.out" }, "-=0.3");
    }, pageRef);
    return () => { try { ctx.revert(); } catch (_) {} };
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 grid-bg overflow-hidden">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-[#2563eb]/8 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="page-label inline-block px-3 py-1 mb-5 text-xs font-semibold text-[#06b6d4] border border-[rgba(6,182,212,0.3)] bg-[rgba(6,182,212,0.05)] rounded-full uppercase tracking-widest">
              Products & Services
            </span>
            <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
              {["Cutting-edge", "solutions"].map((w, i) => (
                <span key={i} className="split-word mr-[0.22em]">
                  <span className="split-word-inner page-title-word">{w}</span>
                </span>
              ))}
              <br />
              {["for", "real", "impact"].map((w, i) => (
                <span key={i} className="split-word mr-[0.22em]">
                  <span className={`split-word-inner page-title-word ${i === 2 ? "gradient-text" : ""}`}>{w}</span>
                </span>
              ))}
            </h1>
            <p className="page-desc text-[#94a3b8] text-xl leading-relaxed font-light">
              From AI analytics to autonomous drones — our products and services are built to solve meaningful problems with state-of-the-art technology.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Our Services" sub="Three core capability areas driving our work." />
          <div className="space-y-6">
            {SERVICES.map((service, index) => {
              const Icon = ICONS[service.icon as keyof typeof ICONS];
              return <ServiceCard key={service.id} service={service} Icon={Icon} index={index} />;
            })}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-20 lg:py-28 border-t border-[rgba(37,99,235,0.1)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Our Products" sub="Deployed systems solving real-world challenges." />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {PRODUCTS.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function SectionHeading({ title, sub }: { title: string; sub: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".section-h", { y: 30, opacity: 0, duration: 0.6, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 88%" } });
    }, ref);
    return () => { try { ctx.revert(); } catch (_) {} };
  }, []);
  return (
    <div ref={ref} className="mb-12">
      <h2 className="section-h font-heading text-3xl font-bold text-white mb-2">{title}</h2>
      <p className="section-h text-[#94a3b8] font-light">{sub}</p>
    </div>
  );
}

function ServiceCard({ service, Icon, index }: { service: (typeof SERVICES)[0]; Icon: LucideIcon; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        y: 40, opacity: 0, duration: 0.65, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 85%" },
        delay: index * 0.08,
      });
    });
    return () => { try { ctx.revert(); } catch (_) {} };
  }, [index]);

  return (
    <div ref={ref} className="group glass-card rounded-2xl p-8 hover:scale-[1.005] transition-all duration-300" style={{ borderColor: `${service.color}30` }}>
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/3">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${service.color}15`, border: `1px solid ${service.color}40` }}>
            <Icon size={22} style={{ color: service.color }} />
          </div>
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] mb-2" style={{ color: service.color }}>{service.subtitle}</p>
          <h3 className="font-heading text-2xl font-bold text-white mb-3">{service.title}</h3>
          <p className="text-[#94a3b8] text-sm leading-relaxed font-light">{service.description}</p>
        </div>
        <div className="lg:w-2/3">
          <p className="text-xs text-[#475569] uppercase tracking-wider mb-4">Capabilities</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {service.capabilities.map((cap) => (
              <div key={cap} className="flex items-center gap-3">
                <CheckCircle2 size={14} style={{ color: service.color }} className="flex-shrink-0" />
                <span className="text-sm text-[#94a3b8]">{cap}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, index }: { product: (typeof PRODUCTS)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        y: 40, opacity: 0, duration: 0.6, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 88%" },
        delay: index * 0.08,
      });
    });
    return () => { try { ctx.revert(); } catch (_) {} };
  }, [index]);

  return (
    <div ref={ref} className="group glass-card rounded-2xl p-7 hover:scale-[1.01] transition-all duration-300 cursor-default" style={{ borderColor: `${product.color}30` }}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-mono text-2xl font-bold tracking-tight mb-1" style={{ color: product.color }}>{product.name}</h3>
          <p className="text-sm font-medium text-[#64748b]">{product.tagline}</p>
        </div>
        <ArrowUpRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: product.color }} />
      </div>
      <p className="text-[#94a3b8] text-sm leading-relaxed mb-6 font-light">{product.description}</p>
      <div className="flex flex-wrap gap-2">
        {product.tech.map((t) => (
          <span key={t} className="px-2.5 py-1 text-xs font-medium rounded-lg font-mono" style={{ backgroundColor: `${product.color}15`, color: product.color }}>{t}</span>
        ))}
      </div>
      <div className="mt-6 h-0.5 rounded-full w-12 group-hover:w-full transition-all duration-500" style={{ backgroundColor: product.color }} />
    </div>
  );
}
