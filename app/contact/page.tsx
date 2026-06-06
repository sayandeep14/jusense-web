"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, Clock, Send, CheckCircle, User, MessageSquare } from "lucide-react";
import { TEAM } from "@/data/content";

export default function ContactPage() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 grid-bg" ref={heroRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-3 py-1 mb-5 text-xs font-semibold text-[#06b6d4] border border-[rgba(6,182,212,0.3)] bg-[rgba(6,182,212,0.05)] rounded-full uppercase tracking-widest">
              Contact
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Let&apos;s work{" "}
              <span className="gradient-text">together</span>
            </h1>
            <p className="text-[#94a3b8] text-xl leading-relaxed">
              Open for research collaborations, industrial partnerships,
              and internship applications.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact content */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Left: info */}
            <div className="lg:col-span-2 space-y-8">
              {/* Contact methods */}
              <div className="glass-card rounded-2xl p-6 space-y-5">
                <h3 className="text-base font-semibold text-white">Get in touch</h3>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[rgba(37,99,235,0.15)] flex items-center justify-center flex-shrink-0">
                    <Mail size={15} className="text-[#2563eb]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#475569] mb-0.5">General</p>
                    <a href="mailto:hello@jusense.org" className="text-sm text-[#94a3b8] hover:text-[#06b6d4] transition-colors">
                      hello@jusense.org
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[rgba(37,99,235,0.15)] flex items-center justify-center flex-shrink-0">
                    <Mail size={15} className="text-[#2563eb]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#475569] mb-0.5">Research & Datasets</p>
                    <a href="mailto:jusenseresearch@gmail.com" className="text-sm text-[#94a3b8] hover:text-[#06b6d4] transition-colors">
                      jusenseresearch@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[rgba(37,99,235,0.15)] flex items-center justify-center flex-shrink-0">
                    <Clock size={15} className="text-[#2563eb]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#475569] mb-0.5">Response time</p>
                    <p className="text-sm text-[#94a3b8]">~2 working days</p>
                  </div>
                </div>
              </div>

              {/* Team */}
              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-base font-semibold text-white mb-5">Key Contacts</h3>
                <div className="space-y-5">
                  {TEAM.map((member) => (
                    <div key={member.name} className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#2563eb] to-[#06b6d4] flex items-center justify-center flex-shrink-0">
                        <User size={14} className="text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{member.name}</p>
                        <p className="text-xs text-[#64748b] mb-1">{member.role}</p>
                        <div className="flex flex-col gap-1">
                          <a href={`mailto:${member.email}`} className="text-xs text-[#94a3b8] hover:text-[#06b6d4] transition-colors flex items-center gap-1">
                            <Mail size={10} /> {member.email}
                          </a>
                          <a href={`tel:${member.phone}`} className="text-xs text-[#94a3b8] hover:text-[#06b6d4] transition-colors flex items-center gap-1">
                            <Phone size={10} /> {member.phone}
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div className="lg:col-span-3">
              <div className="glass-card rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-7">
                  <MessageSquare size={18} className="text-[#2563eb]" />
                  <h3 className="text-lg font-semibold text-white">Send a message</h3>
                </div>

                {status === "success" ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <CheckCircle size={48} className="text-green-400 mb-4" />
                    <h4 className="text-lg font-semibold text-white mb-2">Message sent!</h4>
                    <p className="text-[#94a3b8] text-sm">We&apos;ll get back to you within 2 working days.</p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="mt-6 text-sm text-[#2563eb] hover:text-[#06b6d4] transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs text-[#64748b] mb-2 uppercase tracking-wider">Name</label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full px-4 py-2.5 text-sm bg-white/5 border border-[rgba(37,99,235,0.2)] rounded-xl text-white placeholder-[#475569] focus:outline-none focus:border-[#2563eb] focus:bg-[rgba(37,99,235,0.05)] transition-all"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-[#64748b] mb-2 uppercase tracking-wider">Email</label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full px-4 py-2.5 text-sm bg-white/5 border border-[rgba(37,99,235,0.2)] rounded-xl text-white placeholder-[#475569] focus:outline-none focus:border-[#2563eb] focus:bg-[rgba(37,99,235,0.05)] transition-all"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-[#64748b] mb-2 uppercase tracking-wider">Subject</label>
                      <input
                        type="text"
                        required
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="w-full px-4 py-2.5 text-sm bg-white/5 border border-[rgba(37,99,235,0.2)] rounded-xl text-white placeholder-[#475569] focus:outline-none focus:border-[#2563eb] focus:bg-[rgba(37,99,235,0.05)] transition-all"
                        placeholder="Research collaboration / Internship / General inquiry"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#64748b] mb-2 uppercase tracking-wider">Message</label>
                      <textarea
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full px-4 py-2.5 text-sm bg-white/5 border border-[rgba(37,99,235,0.2)] rounded-xl text-white placeholder-[#475569] focus:outline-none focus:border-[#2563eb] focus:bg-[rgba(37,99,235,0.05)] transition-all resize-none"
                        placeholder="Describe your inquiry, project idea, or collaboration proposal..."
                      />
                    </div>

                    {status === "error" && (
                      <p className="text-sm text-red-400">
                        Something went wrong. Please email us directly at hello@jusense.org
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2563eb] rounded-xl hover:bg-[#1d4ed8] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                    >
                      {status === "loading" ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={14} />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
