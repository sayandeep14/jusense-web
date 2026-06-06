export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products & Services", href: "/products" },
  { label: "Case Studies", href: "/casestudy" },
  { label: "Research", href: "/research" },
  { label: "Training", href: "/training", badge: "New" },
  { label: "Contact", href: "/contact" },
];

export const SERVICES = [
  {
    id: "ai",
    title: "AI & Data Analytics",
    subtitle: "Intelligent solutions at scale",
    description:
      "Cutting-edge AI solutions, data science, and analytics services tailored to your business needs — from predictive modeling to deep data insights.",
    capabilities: [
      "Object Detection & Tracking",
      "Image Segmentation",
      "Visual Question Answering (VQA)",
      "LLM Fine-tuning",
      "Emotion Recognition",
      "Predictive Forecasting",
    ],
    icon: "Brain",
    color: "#2563eb",
    glowColor: "rgba(37, 99, 235, 0.3)",
  },
  {
    id: "drone-survey",
    title: "Drone Survey & Processing",
    subtitle: "Eyes from above, intelligence below",
    description:
      "High-resolution aerial imagery and video processing for land mapping, infrastructure monitoring, and environmental analysis using advanced AI.",
    capabilities: [
      "3D Modeling & Orthomosaic",
      "DEM / DTM / DSM Generation",
      "LULC Mapping",
      "Infrastructure Monitoring",
      "Plantation Monitoring",
      "Volumetric Analysis",
    ],
    icon: "Radar",
    color: "#06b6d4",
    glowColor: "rgba(6, 182, 212, 0.3)",
  },
  {
    id: "drone-build",
    title: "Drone Building & AI Integration",
    subtitle: "Custom autonomous platforms",
    description:
      "Custom multirotor drones with integrated AI for autonomous operations, intelligent object detection, and smart navigation in agriculture, construction, and surveillance.",
    capabilities: [
      "Autonomous Drones",
      "FPV Racing Drones",
      "Agricultural Drones",
      "Autonomous Charging Systems",
      "AI-powered Navigation",
      "Object Detection Systems",
    ],
    icon: "Cpu",
    color: "#7c3aed",
    glowColor: "rgba(124, 58, 237, 0.3)",
  },
];

export const PRODUCTS = [
  {
    id: "roadai",
    name: "RoADAI",
    tagline: "Road Anomaly Detection & Mapping",
    description:
      "An automated platform for continuous road monitoring using IoT and deep learning. Identifies surface defects like potholes and cracks through smartphone-mounted cameras in vehicles.",
    tech: ["YOLOv8", "Mask R-CNN", "IoT", "Cloud", "Real-time Maps"],
    releaseDate: "19-06-2023",
    image: "/images/roadai.jpg",
    color: "#2563eb",
  },
  {
    id: "plantai",
    name: "PlantAI",
    tagline: "AI-Powered Forest Plantation Management",
    description:
      "Advanced drone system leveraging computer vision and AI for forest health monitoring. Validated at Radhanagar Forest Range, Bankura (N) Division, West Bengal.",
    tech: ["Computer Vision", "Drone AI", "Forest Analytics", "Predictive AI"],
    releaseDate: "12-07-2024",
    image: "/images/plantai.jpg",
    color: "#16a34a",
  },
  {
    id: "infram",
    name: "InfraM",
    tagline: "Infrastructure Monitoring System",
    description:
      "Comprehensive aerial infrastructure inspection platform for monitoring roads, bridges, and urban infrastructure using drone-captured imagery and AI analysis.",
    tech: ["Aerial Imaging", "AI Analysis", "Reporting", "GIS Integration"],
    releaseDate: "2024",
    image: "/images/infram.jpg",
    color: "#06b6d4",
  },
  {
    id: "droneai-avs",
    name: "DroneAI-AVS",
    tagline: "Aerial Vigilance System",
    description:
      "Autonomous drone platform with advanced computer vision for border and sensitive area monitoring with real-time individual detection, classification, and tracking.",
    tech: ["YOLOv8", "Real-time Tracking", "Autonomous Ops", "Edge AI"],
    releaseDate: "24-10-2024",
    image: "/images/droneai.jpg",
    color: "#7c3aed",
  },
];

export const CASE_STUDIES = [
  {
    id: "roadai",
    title: "RoADAI",
    subtitle: "Road Anomaly Detection & Mapping System",
    date: "June 2023",
    description:
      "JUSense created an automated platform for continuous road monitoring using IoT and deep learning. The system identifies surface defects like potholes and cracks through smartphone-mounted cameras.",
    technologies: ["YOLOv8", "Mask R-CNN", "IoT", "Cloud Infrastructure"],
    outcomes: [
      "Geotagged anomalies on real-time map",
      "Route recommendations based on road conditions",
      "Detailed maintenance reports for infrastructure teams",
      "Multi-vehicle deployment capability",
    ],
    contact: "jusenseresearch@gmail.com",
    color: "#2563eb",
  },
  {
    id: "plantai",
    title: "PlantAI",
    subtitle: "AI-Powered Drone-Based Forest Plantation Management",
    date: "July 2024",
    description:
      "An advanced drone system leveraging computer vision and AI for forest health monitoring and sustainable management, validated at Radhanagar Forest Range, West Bengal.",
    technologies: ["Computer Vision", "AI", "Drone Surveying", "Deep Learning"],
    outcomes: [
      "Automated forest health assessment",
      "Predictive analysis for plantation management",
      "Decision support for forestry teams",
      "Validated at real forest range in West Bengal",
    ],
    contact: "jusenseresearch@gmail.com",
    color: "#16a34a",
  },
  {
    id: "droneai-avs",
    title: "DroneAI-AVS",
    subtitle: "Aerial Vigilance System for Enhanced Surveillance",
    date: "October 2024",
    description:
      "Autonomous drone platform with advanced computer vision for border and sensitive area monitoring, featuring real-time person detection and tracking with minimal human intervention.",
    technologies: [
      "Fine-tuned YOLOv8",
      "Downward Camera",
      "Autonomous Navigation",
      "Edge Computing",
    ],
    outcomes: [
      "Real-time individual detection and classification",
      "Autonomous operation with minimal human oversight",
      "Continuous surveillance coverage",
      "Suitable for border & sensitive area monitoring",
    ],
    contact: "jusenseresearch@gmail.com",
    color: "#7c3aed",
  },
];

export const RESEARCH_AREAS = [
  {
    id: "ai-social-good",
    title: "AI For Social Good",
    description:
      "Applying AI to address significant current issues in social, environmental, and public health domains.",
    topics: [
      "Pollution Monitoring",
      "Smart City Solutions",
      "Emotion Recognition",
      "Road Condition Monitoring",
      "Health Analytics",
    ],
    count: 31,
    color: "#2563eb",
  },
  {
    id: "geoinformatics",
    title: "Geoinformatics",
    description:
      "Art, science and technology of acquiring, storing, analyzing, producing, and disseminating geoinformation.",
    topics: [
      "Urban Planning",
      "Natural Hazard Risk",
      "Landslide Analysis",
      "Spatial Data Processing",
      "Disaster Management",
    ],
    count: 6,
    color: "#06b6d4",
  },
  {
    id: "iot",
    title: "Internet of Things",
    description:
      "IoT-based crowd and participatory sensing for smart city dynamics including air quality, noise pollution, and health monitoring.",
    topics: [
      "Smart City Sensing",
      "Air Quality Monitoring",
      "Participatory Sensing",
      "Smart Buildings",
      "Crowd Sensing",
    ],
    count: 26,
    color: "#7c3aed",
  },
  {
    id: "social-network",
    title: "Social Network Analysis",
    description:
      "Analyzing social systems using networks and graph theory — influence, community detection, and information spreading.",
    topics: [
      "Influence Maximization",
      "Community Detection",
      "Graph Theory",
      "Information Spreading",
      "Network Centrality",
    ],
    count: 17,
    color: "#f59e0b",
  },
];

export const STATS = [
  { value: 80, suffix: "+", label: "Research Papers" },
  { value: 4, suffix: "", label: "Research Domains" },
  { value: 3, suffix: "", label: "Deployed Products" },
  { value: 2022, suffix: "", label: "Founded" },
];

export const TEAM = [
  {
    name: "Prof. Sarbani Roy",
    role: "Co-founder & Principal Investigator",
    affiliation: "Jadavpur University",
    email: "sarbani.roy@gmail.com",
    phone: "+91 9051639328",
  },
  {
    name: "Asif Iqbal Middya",
    role: "Co-founder & Lead Researcher",
    affiliation: "Jadavpur University",
    email: "asif.md.ju@gmail.com",
    phone: "+91 8240625904",
  },
];

export const SPOTLIGHT_VIDEOS: { id: string; title: string; description: string }[] = [];

export const TRAINING = {
  title: "Summer Industrial Training Program 2025",
  description:
    "Gain hands-on experience in AI, machine learning, drone technology, and IoT systems with JUSense Technologies. Work alongside researchers from Jadavpur University on real-world projects.",
  highlights: [
    "Hands-on drone building and programming",
    "AI & ML model development",
    "Real project deployment experience",
    "Certificate from JUSense Technologies",
    "Mentorship from Jadavpur University faculty",
  ],
  contact: "hello@jusense.org",
  duration: "Summer 2025",
};
