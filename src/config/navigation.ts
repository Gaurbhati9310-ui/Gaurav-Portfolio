export const headerNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
] as const;

export const moreNav = [
  { label: "Work", href: "/work" },
  { label: "Achievements", href: "/achievements" },
  { label: "Resume", href: "/resume" },
  { label: "Favourites", href: "/favourites" },
  { label: "Books", href: "/books" },
] as const;

export const footerNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Work", href: "/work" },
  { label: "Achievements", href: "/achievements" },
  { label: "Resume", href: "/resume" },
  { label: "Favourites", href: "/favourites" },
  { label: "Books", href: "/books" },
] as const;

export const commandItems = [
  ...footerNav.map((item) => ({ label: item.label, href: item.href })),
  { label: "X", href: "https://x.com/GauravBhat2005", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/gaurav-bhati-12a690362/", external: true },
  { label: "GitHub", href: "https://github.com/Gaurbhati9310-ui", external: true },
  { label: "LeetCode (412 solved)", href: "https://leetcode.com/u/Gaur_bhati9310/", external: true },
  { label: "CodeChef", href: "https://www.codechef.com/users/gaur_bhati9310", external: true },
  { label: "Codeforces", href: "https://codeforces.com/profile/Gaurav_Bhati", external: true },
  { label: "Email", href: "mailto:gaurbhati9310@gmail.com", external: true },
  { label: "EntreSkill Hub Live", href: "https://skill-to-spark-97.lovable.app", external: true },
  { label: "NagarSeva Live", href: "https://nagarseva-hackathon.vercel.app/", external: true },
  { label: "VitalSense APK Releases", href: "https://github.com/alexansh/VitalSense/releases/tag/version", external: true },
];
