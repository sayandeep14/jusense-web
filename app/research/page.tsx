"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { BookOpen, ExternalLink } from "lucide-react";
import { RESEARCH_AREAS } from "@/data/content";

const ALL_PAPERS = [
  {
    area: "ai-social-good",
    title: "Short-term air pollution prediction using graph convolutional neural networks",
    authors: "Swadesh Jana, Asif Iqbal Middya, Sarbani Roy",
    venue: "Technological Forecasting and Social Change, Elsevier",
  },
  {
    area: "ai-social-good",
    title: "Spatio-temporal variation of Covid-19 health outcomes in India using deep learning based models",
    authors: "Asif Iqbal Middya, Sarbani Roy",
    venue: "Technological Forecasting and Social Change, Elsevier",
  },
  {
    area: "ai-social-good",
    title: "Deep learning based multimodal emotion recognition using model-level fusion of audio–visual modalities",
    authors: "Asif Iqbal Middya, Baibhav Nag, Sarbani Roy",
    venue: "Knowledge-Based Systems",
  },
  {
    area: "ai-social-good",
    title: "Effective MLP and CNN based ensemble learning for speech emotion recognition",
    authors: "Asif Iqbal Middya, Baibhav Nag, Sarbani Roy",
    venue: "Multimedia Tools and Applications, Springer US",
  },
  {
    area: "ai-social-good",
    title: "Attention enhanced hybrid model for spatiotemporal nowcasting of particulate matter concentrations",
    authors: "Amartya Choudhury, Asif Iqbal Middya, Sarbani Roy",
    venue: "Sustainable Cities and Society, Elsevier",
  },
  {
    area: "ai-social-good",
    title: "PotSpot: Participatory sensing based monitoring system for pothole detection using deep learning",
    authors: "S Patra, AI Middya, S Roy",
    venue: "Multimedia Tools and Applications, Springer US",
  },
  {
    area: "ai-social-good",
    title: "Pollutant specific optimal deep learning and statistical model building for air quality forecasting",
    authors: "Asif Iqbal Middya, Sarbani Roy",
    venue: "Environmental Pollution",
  },
  {
    area: "ai-social-good",
    title: "Forecasting chaotic weather variables with echo state networks and a novel swing training approach",
    authors: "Arkadeep De, Arpan Nandi, Arjun Mallick, Asif Iqbal Middya, Sarbani Roy",
    venue: "Knowledge-Based Systems",
  },
  {
    area: "ai-social-good",
    title: "Mars-TRP: Classification of Mars imagery using dynamic polling between transferred features",
    authors: "Arpan Nandi, Arjun Mallick, Arkadeep De, Asif Iqbal Middya, Sarbani Roy",
    venue: "Engineering Applications of Artificial Intelligence, Elsevier",
  },
  {
    area: "ai-social-good",
    title: "OccupancySense: Context-based indoor occupancy detection & prediction using CatBoost model",
    authors: "Joy Dutta, Sarbani Roy",
    venue: "Applied Soft Computing",
  },
  {
    area: "geoinformatics",
    title: "Spatial Variations of Landslide Severity with respect to Meteorological and Soil Related Factors",
    authors: "Kunal Dutta, Arkaprabha Poddar, Asif Iqbal Middya, Sarbani Roy",
    venue: "Natural Hazards Journal",
  },
  {
    area: "geoinformatics",
    title: "Geographically varying relationships of COVID-19 mortality with different factors in India",
    authors: "AI Middya, S Roy",
    venue: "Scientific Reports, Nature",
  },
  {
    area: "geoinformatics",
    title: "Spatial Interpolation Techniques on Participatory Sensing Data",
    authors: "AI Middya, S Roy",
    venue: "ACM Transactions on Spatial Algorithms and Systems",
  },
  {
    area: "iot",
    title: "Jusense: a unified framework for participatory-based urban sensing system",
    authors: "AI Middya, S Roy, J Dutta, R Das",
    venue: "Mobile Networks and Applications, Springer US",
  },
  {
    area: "iot",
    title: "IoT-cloud based traffic honk monitoring system: empowering participatory sensing",
    authors: "Asif Iqbal Middya, Sarbani Roy",
    venue: "Multimedia Tools and Applications, Springer US",
  },
  {
    area: "iot",
    title: "Spatiotemporal variability analysis of air pollution data from IoT based participatory sensing",
    authors: "Asif Iqbal Middya, Sarbani Roy, Rituparna Das",
    venue: "Journal of Ambient Intelligence and Humanized Computing, Springer",
  },
  {
    area: "iot",
    title: "CityLightSense: A Participatory Sensing based System for Monitoring and Mapping of Illumination levels",
    authors: "Asif Iqbal Middya, Sarbani Roy, Debjani Chottopadhyay",
    venue: "ACM Transactions on Spatial Algorithms and Systems",
  },
  {
    area: "iot",
    title: "AirSense: Opportunistic crowd-sensing based air quality monitoring system for smart city",
    authors: "Joy Dutta, Firoj Gazi, Sarbani Roy, Chandreyee Chowdhury",
    venue: "IEEE SENSORS 2016",
  },
  {
    area: "social-network",
    title: "Social Network Analysis of Cricket Community Using a Composite Distributed Framework",
    authors: "S Roy, P Dey, D Kundu",
    venue: "IEEE Transactions on Computational Social Systems",
  },
  {
    area: "social-network",
    title: "Influence maximization in online social network using different centrality measures as seed node",
    authors: "P Dey, A Chaterjee, S Roy",
    venue: "Sādhanā, Springer India",
  },
  {
    area: "social-network",
    title: "Centrality measures on segmented entropy networks to identify influencers for financial market scenario",
    authors: "Anwesha Sengupta, Asif Iqbal Middya, Sarbani Roy",
    venue: "International Journal of Data Science and Analytics",
  },
];

export default function ResearchPage() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });
  const [activeArea, setActiveArea] = useState<string | null>(null);

  const filtered = activeArea
    ? ALL_PAPERS.filter((p) => p.area === activeArea)
    : ALL_PAPERS;

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-20 lg:py-28 grid-bg" ref={heroRef}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-1/2 w-96 h-64 rounded-full bg-[#2563eb]/8 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-3 py-1 mb-5 text-xs font-semibold text-[#2563eb] border border-[rgba(37,99,235,0.3)] bg-[rgba(37,99,235,0.05)] rounded-full uppercase tracking-widest">
              Research
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Advancing{" "}
              <span className="gradient-text">science</span>
              <br />
              for social good
            </h1>
            <p className="text-[#94a3b8] text-xl leading-relaxed">
              80+ publications across AI, IoT, Geoinformatics, and Social
              Network Analysis — from Jadavpur University faculty and students.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Research areas */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            {RESEARCH_AREAS.map((area, i) => (
              <AreaCard
                key={area.id}
                area={area}
                index={i}
                active={activeArea === area.id}
                onClick={() =>
                  setActiveArea(activeArea === area.id ? null : area.id)
                }
              />
            ))}
          </div>

          {/* Filter indicator */}
          {activeArea && (
            <div className="flex items-center gap-3 mb-8">
              <span className="text-sm text-[#94a3b8]">
                Showing papers in:{" "}
                <strong className="text-white">
                  {RESEARCH_AREAS.find((a) => a.id === activeArea)?.title}
                </strong>
              </span>
              <button
                onClick={() => setActiveArea(null)}
                className="text-xs text-[#475569] hover:text-white border border-[rgba(37,99,235,0.2)] px-3 py-1 rounded-lg transition-colors"
              >
                Clear filter
              </button>
            </div>
          )}

          {/* Papers list */}
          <div className="space-y-3">
            {filtered.map((paper, index) => (
              <PaperCard key={index} paper={paper} index={index} />
            ))}
          </div>

          <p className="text-center text-xs text-[#475569] mt-10">
            Showing {filtered.length} of {ALL_PAPERS.length} selected publications.
            Full list available on request — contact{" "}
            <a href="mailto:hello@jusense.org" className="text-[#2563eb]">
              hello@jusense.org
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}

function AreaCard({
  area,
  index,
  active,
  onClick,
}: {
  area: (typeof RESEARCH_AREAS)[0];
  index: number;
  active: boolean;
  onClick: () => void;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onClick={onClick}
      className="glass-card rounded-2xl p-5 cursor-pointer transition-all duration-300 hover:scale-[1.02]"
      style={{
        borderColor: active ? area.color : `${area.color}30`,
        boxShadow: active ? `0 0 20px ${area.color}30` : "none",
      }}
    >
      <div
        className="text-3xl font-bold mb-1"
        style={{ color: area.color }}
      >
        {area.count}
      </div>
      <p className="text-xs text-[#475569] mb-3">publications</p>
      <h3 className="text-sm font-semibold text-white">{area.title}</h3>
    </motion.div>
  );
}

function PaperCard({
  paper,
  index,
}: {
  paper: (typeof ALL_PAPERS)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });
  const area = RESEARCH_AREAS.find((a) => a.id === paper.area);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.4) }}
      className="group glass-card rounded-xl p-5 hover:border-[rgba(37,99,235,0.3)] transition-all duration-200"
    >
      <div className="flex items-start gap-4">
        <div
          className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center mt-0.5"
          style={{ backgroundColor: `${area?.color}15` }}
        >
          <BookOpen size={14} style={{ color: area?.color }} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-white leading-snug mb-1.5">
            {paper.title}
          </h3>
          <p className="text-xs text-[#64748b] mb-1">{paper.authors}</p>
          <p className="text-xs text-[#475569] italic">{paper.venue}</p>
        </div>
        <ExternalLink
          size={14}
          className="flex-shrink-0 text-[#475569] opacity-0 group-hover:opacity-100 transition-opacity mt-1"
        />
      </div>
    </motion.div>
  );
}
