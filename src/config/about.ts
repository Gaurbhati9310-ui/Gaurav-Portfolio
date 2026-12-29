import { heroConfig } from "@/config/hero";

export const aboutConfig = {
  headline: ["From curiosity and code", "to systems that solve real problems."],
  intro:
    "I'm Gaurav Bhati — a **Computer Science undergraduate** focused on software development, full-stack web applications, and AI-assisted engineering. I enjoy turning real-world ideas into clean, reliable products while continuously strengthening my **DSA and problem-solving** foundations.",
  quote:
    "I believe in structured problem-solving, continuous learning, and building iteratively until the solution works where it matters.",
  traits: ["Full-Stack", "Problem Solver", "AI Systems", "Curious"] as const,
  traitStyles: {
    "Full-Stack":
      "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800/80 dark:bg-sky-950/40 dark:text-sky-300",
    "Problem Solver":
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/80 dark:bg-emerald-950/40 dark:text-emerald-300",
    "AI Systems":
      "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-800/80 dark:bg-violet-950/40 dark:text-violet-300",
    Curious:
      "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800/80 dark:bg-amber-950/40 dark:text-amber-300",
  },
  meta: [
    { label: "Location", value: heroConfig.location },
    { label: "Status", value: "Pursuing B.Tech CSE @ GL Bajaj (8.76 CGPA)" },
    { label: "Focus", value: "Full-Stack · Java/Spring Boot · AI · DSA" },
  ],
  story: {
    title: "How it started",
    paragraphs: [
      "I'm pursuing my B.Tech in Computer Science and Engineering at **GL Bajaj Institute of Technology and Management**, Greater Noida (2024–2028), currently holding a **8.76 CGPA**. My journey started with core fundamentals — C, C++, Python, JavaScript, and databases — and quickly grew into building end-to-end applications.",
      "I learn best by shipping real projects. During my virtual internship at **Unified Mentor Pvt. Ltd.**, I independently built and deployed **EntreSkill Hub** using Next.js, Node.js, Express, and MongoDB. Around the same time, I sharpened my backend fundamentals through a **Junior Spring Boot Developer** internship at YuvaIntern.",
      "Hackathons taught me how to build under pressure with a team. For **Smart India Hackathon 2026 (SIH26-26133)**, our team built **VitalSense (SehatSetu)** — an offline-first rural healthcare Android app selected at the college level. We also built **NagarSeva**, a civic grievance platform powered by Spring Boot and Groq API (Llama 3.3), and **webPulse**, a self-healing AI ecosystem radar for Scrape-Verse 2026.",
      "Alongside development, I actively practice competitive programming — with **412+ problems solved on LeetCode** and active profiles on CodeChef and Codeforces — while exploring AR/VR (**AstroVision**, Team Leader at Aalgorix) and modern AI tooling.",
    ],
  },
  principles: {
    title: "How I approach engineering",
    items: [
      {
        title: "Structured problem-solving",
        description:
          "Break ambiguous requirements into clear steps, edge cases, and testable units before writing code.",
      },
      {
        title: "Learn by building",
        description:
          "Every internship, bootcamp, and hackathon is an opportunity to ship something real and understand the stack end to end.",
      },
      {
        title: "Iterate with purpose",
        description:
          "Start with a clean working foundation, validate feedback, and refine reliability, UX, and performance over time.",
      },
      {
        title: "Solve practical problems",
        description:
          "Whether offline rural health, civic reporting, or skill-to-business guidance, I care about software that actually helps people.",
      },
    ],
  },
  beyond: {
    title: "Beyond the code",
    paragraphs: [
      "When I step away from code and problem sets, you'll usually find me **reading fiction**, **traveling**, listening to **music**, playing **chess**, going for a **run**, **writing books**, or catching up on **movies and series**.",
      "I admire builders and storytellers who combine **clarity**, **discipline**, and **curiosity** — and that's the mindset I bring to engineering too.",
    ],
  },
  connectLinks: [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/gaurav-bhati-12a690362/",
      icon: "linkedin" as const,
    },
    {
      name: "GitHub",
      href: "https://github.com/Gaurbhati9310-ui",
      icon: "github" as const,
    },
    {
      name: "X",
      href: "https://x.com/GauravBhat2005",
      icon: "x" as const,
    },
    {
      name: "Email",
      href: "mailto:gaurbhati9310@gmail.com",
      icon: "mail" as const,
    },
  ],
};
