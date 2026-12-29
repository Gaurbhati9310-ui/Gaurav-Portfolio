export type Project = {
  slug: string;
  title: string;
  date: string;
  description: string;
  tech: string[];
  href: string;
  website?: string;
  featured?: boolean;
  cover?: string;
  gradient: string;
};

export const projects: Project[] = [
  {
    slug: "vitalsense",
    title: "VitalSense (SehatSetu)",
    date: "10.2026",
    description:
      "SIH 2026 (SIH26-26133) college-selected offline-first Android app uniting Patients, ASHA Workers, Doctors, and District Admins with Room outbox sync, WorkManager, ML Kit OCR, CameraX tele-consultation, and 4-language runtime i18n.",
    tech: ["Android", "Kotlin", "Jetpack Compose", "Room", "WorkManager", "Firebase"],
    href: "https://github.com/alexansh/VitalSense",
    website: "https://github.com/alexansh/VitalSense/releases/tag/version",
    featured: true,
    cover: "/assets/projects/vitalsense.jpeg",
    gradient: "from-emerald-500/25 via-green-500/15 to-lime-500/25",
  },
  {
    slug: "entreskill-hub",
    title: "EntreSkill Hub",
    date: "06.2026",
    description:
      "Individual full-stack entrepreneurship platform helping users turn existing skills into business opportunities through skill assessments, idea recommendations, structured roadmaps, learning resources, and mentorship.",
    tech: ["React", "Next.js", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    href: "https://github.com/Gaurbhati9310-ui/skill-to-spark-97",
    website: "https://skill-to-spark-97.lovable.app",
    featured: true,
    cover: "/assets/projects/entreskill hub.png",
    gradient: "from-blue-500/25 via-indigo-500/15 to-violet-500/25",
  },
  {
    slug: "nagarseva",
    title: "NagarSeva",
    date: "10.2026",
    description:
      "Full-stack civic grievance reporting platform featuring photo & geolocation reporting, ward-wise assignment, public dashboards, and AI-assisted routing, priority classification & summaries via Groq API / Llama 3.3.",
    tech: ["React", "Vite", "Tailwind CSS", "Java", "Spring Boot", "PostgreSQL", "Groq API"],
    href: "https://github.com/alexansh/nagarseva-hackathon",
    website: "https://nagarseva-hackathon.vercel.app/",
    featured: false,
    cover: "/assets/projects/Nagarseva.png",
    gradient: "from-amber-500/25 via-orange-500/15 to-yellow-500/25",
  },
  {
    slug: "webpulse",
    title: "webPulse",
    date: "08.2026",
    description:
      "Autonomous self-healing AI ecosystem radar built for Scrape-Verse Hackathon 2026. Monitors AI directories, detects schema drift, triggers Bright Data Scraper Studio AI healing, and streams live telemetry into a glassmorphism dashboard.",
    tech: ["Node.js", "JavaScript", "RESTful APIs", "Bright Data"],
    href: "https://github.com/Gaurbhati9310-ui/webPulse",
    // website: "https://your-webpulse-demo.vercel.app", // TODO: add once deployed
    featured: false,
    cover: "/assets/projects/webPulse AI.png",
    gradient: "from-violet-500/25 via-purple-500/15 to-fuchsia-500/25",
  },
  {
    slug: "astrovision",
    title: "AstroVision",
    date: "09.2026",
    description:
      "Marker-based Augmented Reality app built with Unity, Vuforia (QCAR), and C# that scans printed zodiac cards and overlays a personalized 3D panel with name, zodiac sign, and daily horoscope predictions.",
    tech: ["Unity", "Vuforia", "C#"],
    href: "https://github.com/Simranchaprana/AstroVision",
    // website: "https://your-astrovision-demo-link", // TODO: add once deployed/released
    featured: false,
    cover: "/assets/projects/AstroVision  Horoscope.png",
    gradient: "from-cyan-500/25 via-blue-500/15 to-indigo-500/25",
  },
];
