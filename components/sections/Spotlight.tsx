"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Play, PlayCircle } from "lucide-react";
import { SPOTLIGHT_VIDEOS } from "@/data/content";

function YouTubeEmbed({ videoId, title }: { videoId: string; title: string }) {
  return (
    <div className="group glass-card rounded-2xl overflow-hidden">
      <div className="relative aspect-video">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
      <div className="p-4">
        <p className="text-sm font-medium text-[#94a3b8] flex items-center gap-2">
          <Play size={14} className="text-[#ff0000]" />
          {title}
        </p>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center glass-card rounded-2xl">
      <div className="w-16 h-16 rounded-2xl bg-[rgba(37,99,235,0.1)] flex items-center justify-center mb-4">
        <PlayCircle size={28} className="text-[#2563eb]" />
      </div>
      <p className="text-[#94a3b8] text-sm">
        Videos coming soon. Check back for demos and project showcases.
      </p>
    </div>
  );
}

export default function Spotlight() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  if (SPOTLIGHT_VIDEOS.length === 0) return null;

  return (
    <section className="relative py-24 lg:py-32" ref={ref}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#ff0000]/20 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-xs font-semibold text-[#ff4444] border border-[rgba(255,68,68,0.3)] bg-[rgba(255,68,68,0.05)] rounded-full uppercase tracking-widest">
            <Play size={12} />
            In the Spotlight
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Watch our <span className="gradient-text">work in action</span>
          </h2>
        </motion.div>

        {SPOTLIGHT_VIDEOS.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPOTLIGHT_VIDEOS.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <YouTubeEmbed videoId={video.id} title={video.title} />
              </motion.div>
            ))}
          </div>
        ) : (
          <EmptyState />
        )}
      </div>
    </section>
  );
}
