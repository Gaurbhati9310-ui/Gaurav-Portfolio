export type TechItem = {
  name: string;
  icon: string;
};

export const techStack: TechItem[] = [
  // Programming Languages
  { name: "C", icon: "/assets/icons/c.svg" },
  { name: "C++", icon: "cplusplus" },
  { name: "Python", icon: "/assets/icons/python.svg" },
  { name: "JavaScript", icon: "/assets/icons/javascript.svg" },
  { name: "Java", icon: "/assets/icons/java.svg" },

  // Frontend & Web Technologies
  { name: "HTML", icon: "/assets/icons/html.svg" },
  { name: "CSS", icon: "/assets/icons/css.svg" },
  { name: "React", icon: "/assets/icons/react.svg" },
  { name: "Next.js", icon: "/assets/icons/nextjs.svg" },
  { name: "Vite", icon: "vite" },
  { name: "Tailwind CSS", icon: "/assets/icons/tailwindcss.svg" },
  { name: "React Router", icon: "reactrouter" },
  { name: "Axios", icon: "axios" },
  { name: "Recharts", icon: "/assets/icons/recharts.svg" },

  // Backend & Frameworks
  { name: "Node.js", icon: "/assets/icons/nodejs.svg" },
  { name: "Express", icon: "/assets/icons/express.svg" },
  { name: "Spring Boot", icon: "springboot" },
  { name: "Spring Data JPA", icon: "spring" },
  { name: "Hibernate", icon: "hibernate" },
  { name: "Maven", icon: "apachemaven" },

  // Databases
  { name: "MySQL", icon: "mysql" },
  { name: "PostgreSQL", icon: "/assets/icons/postgresql.svg" },
  { name: "MongoDB", icon: "/assets/icons/mongodb.svg" },
  { name: "Mongoose", icon: "mongoose" },

  // Tools, Platforms & AI
  { name: "Git", icon: "/assets/icons/git.svg" },
  { name: "GitHub", icon: "/assets/icons/github.svg" },
  { name: "Vercel", icon: "/assets/icons/vercel.svg" },
  { name: "Android", icon: "android" },
  { name: "Groq API", icon: "meta" },

  // Coding Profiles
  { name: "LeetCode", icon: "leetcode" },
  { name: "CodeChef", icon: "codechef" },
  { name: "Codeforces", icon: "codeforces" },
];
