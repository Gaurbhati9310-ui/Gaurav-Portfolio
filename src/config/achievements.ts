export type Achievement = {
  slug: string;
  title: string;
  organization: string;
  year: string;
  periodShort: string;
  periodLong: string;
  details?: string[];
  tech?: string[];
  image?: string;
  gallery?: string[];
  featured?: boolean;
};

export const achievements: Achievement[] = [
  {
    slug: "sih-2026-vitalsense",
    title: "Selected at College Level — SIH 2026",
    organization: "Smart India Hackathon 2026 (SIH26-26133)",
    year: "2026",
    periodShort: "2026",
    periodLong: "Smart India Hackathon 2026",
    details: [
      "Selected at the college level under problem statement SIH26-26133 with the group project VitalSense.",
      "Designed an offline-first Android community health workflow covering doorstep intake, on-device triage, queued synchronisation, telehealth referrals and health surveillance.",
    ],
    tech: ["Android", "Kotlin"],
    image: "/assets/achievements/mycoding-workstation.jpg",
    gallery: ["/assets/achievements/mycoding-workstation.jpg"],
    featured: true,
  },
  {
    slug: "aalgorix-ar-vr-2025",
    title: "Team Leader — AR/VR Training Program",
    organization: "Aalgorix (College Collaboration)",
    year: "2025",
    periodShort: "Nov 2025",
    periodLong: "November 2025",
    details: [
      "Completed the AR/VR Immersive Technologies Training & Project Program conducted by Aalgorix in college collaboration.",
      "Served as Team Leader for the Basic AR Horoscope Card project (AstroVision).",
    ],
    tech: ["Unity", "Vuforia", "C#"],
    image: "/assets/achievements/AR_VR bootcamp certificate.jpg",
    gallery: ["/assets/achievements/AR_VR bootcamp certificate.jpg"],
  },
  {
    slug: "leetcode-412-problems",
    title: "412+ DSA Problems Solved",
    organization: "LeetCode · CodeChef · Codeforces",
    year: "2026",
    periodShort: "Ongoing",
    periodLong: "Active Competitive Programmer",
    details: [
      "Solved 412 problems on LeetCode (leetcode.com/u/Gaur_bhati9310).",
      "Active problem solver on CodeChef (gaur_bhati9310) and Codeforces (Gaurav_Bhati).",
    ],
    tech: ["C++", "C", "Python", "LeetCode", "CodeChef", "Codeforces"],
  },
  {
    slug: "ai-certifications",
    title: "AI Essentials Specialization & Certifications",
    organization: "Google / Coursera · Cisco · NASSCOM IndiaAI",
    year: "2026",
    periodShort: "2025 – 2026",
    periodLong: "Verified Learning Milestones",
    details: [
      "Google AI Essentials Specialization — Google / Coursera.",
      "Introduction to Modern AI — Cisco Networking Academy.",
      "Yuva AI for All — NASSCOM, FutureSkills Prime and IndiaAI.",
    ],
    image: "/assets/achievements/AI Essentials Specialization.jpg",
    gallery: [
      "/assets/achievements/AI Essentials Specialization.jpg",
      "/assets/achievements/1M1B_AI_certificate.jpg",
      "/assets/achievements/GenAI Powered Data Analytics Job Simulation, Tata.jpg",
    ],
  },
  {
    slug: "1m1b-green-skills-ai",
    title: "Green Skills & Applied AI Bootcamp",
    organization: "1M1B Foundation",
    year: "2026",
    periodShort: "2026",
    periodLong: "Completion Certificate",
    details: [
      "Completed applied learning activities across campus sustainability, climate data, smart water and ESG-related themes.",
    ],
    tech: ["Python", "Machine Learning"],
    image: "/assets/achievements/1M1B_AI_certificate.jpg",
    gallery: ["/assets/achievements/1M1B_AI_certificate.jpg"],
  },
  {
    slug: "tata-forage-genai-analytics",
    title: "GenAI Powered Data Analytics Job Simulation",
    organization: "Tata Group / Forage",
    year: "2026",
    periodShort: "Jun 2026",
    periodLong: "June 2026",
    details: [
      "Completed virtual job simulation covering exploratory data analysis, risk profiling, delinquency prediction using AI approaches, and business storytelling.",
    ],
    tech: ["Python", "Machine Learning"],
    image: "/assets/achievements/GenAI Powered Data Analytics Job Simulation, Tata.jpg",
    gallery: ["/assets/achievements/GenAI Powered Data Analytics Job Simulation, Tata.jpg"],
  },
];

export function getAchievement(slug: string) {
  return achievements.find((item) => item.slug === slug);
}
