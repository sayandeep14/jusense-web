import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import GSAPCleanupProvider from "@/components/providers/GSAPCleanupProvider";

// All headings + hero — balanced, modern, not stretched
const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// Body text
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

// Monospace — product names, code tags
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "JUSense — AI & Drone Technology for Social Good",
  description:
    "JUSense Technologies — Cutting-edge AI, drone-based surveys, IoT, and machine learning solutions from Jadavpur University. Building technology for social good.",
  keywords: [
    "JUSense", "AI", "drones", "machine learning", "IoT",
    "social good", "Jadavpur University", "drone survey", "computer vision",
  ],
  openGraph: {
    title: "JUSense — AI & Drone Technology for Social Good",
    description: "Cutting-edge AI, drone surveys, and IoT solutions from Jadavpur University.",
    url: "https://jusense.org",
    siteName: "JUSense Technologies",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0f] text-[#f1f5f9] noise-overlay">
        <SmoothScrollProvider>
          <GSAPCleanupProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </GSAPCleanupProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
