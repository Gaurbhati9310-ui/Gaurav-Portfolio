export type ExperienceItem = {
  company: string;
  role: string;
  periodShort: string;
  periodLong: string;
  locationShort: string;
  locationLong: string;
  working?: boolean;
  image?: string;
  details?: string[];
  tech?: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "Unified Mentor Pvt. Ltd.",
    role: "Full Stack Web Development Intern (Virtual)",
    periodShort: "Jun – Jul 2026",
    periodLong: "Jun 2026 – Jul 2026",
    locationShort: "Remote, IN",
    locationLong: "Virtual Internship, India",
    working: false,
    details: [
      "Completed a one-month virtual internship focused on full-stack web development.",
      "Independently designed, built, and deployed EntreSkill Hub — a full-stack entrepreneurship platform helping individuals convert existing skills into business opportunities.",
    ],
    tech: ["React", "Next.js", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
  },
  {
    company: "YuvaIntern",
    role: "Junior Spring Boot Developer Intern (Virtual)",
    periodShort: "Jun – Jul 2026",
    periodLong: "Jun 2026 – Jul 2026",
    locationShort: "Remote, IN",
    locationLong: "Virtual Internship, India",
    working: false,
    details: [
      "Completed a five-week virtual internship in the Junior Spring Boot Developer role.",
      "Gained hands-on exposure to backend application structure and Java Spring Boot fundamentals.",
    ],
    tech: ["Java", "Spring Boot"],
  },
  {
    company: "1M1B",
    role: "Green Skills and Applied AI Bootcamp",
    periodShort: "Bootcamp",
    periodLong: "Completion Certificate",
    locationShort: "Remote, IN",
    locationLong: "India",
    working: false,
    details: [
      "Completed a bootcamp involving applied learning activities across campus sustainability, climate data, smart water and ESG-related themes.",
    ],
    tech: ["Python", "Machine Learning"],
  },
  {
    company: "Tata Group / Forage",
    role: "GenAI Powered Data Analytics Job Simulation",
    periodShort: "Jun 2026",
    periodLong: "June 2026",
    locationShort: "Remote, IN",
    locationLong: "Virtual Job Simulation",
    working: false,
    details: [
      "Completed a virtual job simulation involving exploratory data analysis and risk profiling.",
      "Explored delinquency prediction using AI approaches, business reporting, data storytelling, and AI-informed business strategies.",
    ],
    tech: ["Python", "Machine Learning"],
  },
];
