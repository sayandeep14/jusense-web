import Link from "next/link";
import { Mail, Phone, ExternalLink } from "lucide-react";
import { NAV_LINKS } from "@/data/content";

export default function Footer() {
  return (
    <footer className="relative border-t border-[rgba(37,99,235,0.15)] bg-[#0a0a0f]">
      {/* Top glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#2563eb] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2563eb] to-[#06b6d4] flex items-center justify-center">
                <span className="text-white font-bold text-sm">JS</span>
              </div>
              <span className="font-heading font-bold text-xl tracking-tight text-white">
                JU<span className="gradient-text">Sense</span>
              </span>
            </div>
            <p className="text-[#94a3b8] text-sm leading-relaxed max-w-sm mb-6">
              JUSENSE TECHNOLOGIES PVT. LTD. — Building cutting-edge AI and
              drone solutions from Jadavpur University for social good.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:hello@jusense.org"
                className="flex items-center gap-2 text-sm text-[#94a3b8] hover:text-[#06b6d4] transition-colors"
              >
                <Mail size={14} />
                hello@jusense.org
              </a>
              <a
                href="tel:+918240625904"
                className="flex items-center gap-2 text-sm text-[#94a3b8] hover:text-[#06b6d4] transition-colors"
              >
                <Phone size={14} />
                +91 8240625904
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#94a3b8] hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-[#2563eb] transition-all duration-200 inline-block" />
                    {link.label}
                    {link.badge && (
                      <span className="ml-1 px-1.5 py-0.5 text-[9px] font-semibold bg-[#2563eb]/20 text-[#2563eb] border border-[#2563eb]/30 rounded-full">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Research contact */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Research & Collaboration
            </h3>
            <ul className="space-y-3">
              <li>
                <p className="text-xs text-[#94a3b8] mb-1">Dataset Requests</p>
                <a
                  href="mailto:jusenseresearch@gmail.com"
                  className="text-sm text-[#06b6d4] hover:text-[#2563eb] transition-colors flex items-center gap-1"
                >
                  jusenseresearch@gmail.com
                  <ExternalLink size={10} />
                </a>
              </li>
              <li>
                <p className="text-xs text-[#94a3b8] mb-1">
                  Academic & Industrial Partnerships
                </p>
                <a
                  href="mailto:hello@jusense.org"
                  className="text-sm text-[#06b6d4] hover:text-[#2563eb] transition-colors flex items-center gap-1"
                >
                  hello@jusense.org
                  <ExternalLink size={10} />
                </a>
              </li>
              <li className="pt-2">
                <p className="text-xs text-[#94a3b8]">Response time</p>
                <p className="text-sm text-white">~2 working days</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-[rgba(37,99,235,0.1)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#475569]">
            © {new Date().getFullYear()} JUSENSE TECHNOLOGIES PVT. LTD. All
            rights reserved.
          </p>
          <div className="flex items-center gap-1 text-xs text-[#475569]">
            <span>Built with</span>
            <span className="text-[#2563eb]">♥</span>
            <span>at</span>
            <span className="text-[#94a3b8]">Jadavpur University</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
