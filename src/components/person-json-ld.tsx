import { heroConfig, socialLinks } from "@/config/hero";
import { siteConfig } from "@/config/meta";

const profileLinks = socialLinks
  .filter((link) => link.href.startsWith("http"))
  .map((link) => link.href);

export function PersonJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: heroConfig.name,
        url: siteConfig.url,
        image: `${siteConfig.url}${heroConfig.avatar}`,
        jobTitle: "Software Developer | Full-Stack & AI | CSE Undergraduate",
        description: siteConfig.description,
        email: heroConfig.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Greater Noida",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
        alumniOf: {
          "@type": "EducationalOrganization",
          name: "GL Bajaj Institute of Technology and Management",
          location: {
            "@type": "PostalAddress",
            addressLocality: "Greater Noida",
            addressRegion: "Uttar Pradesh",
            addressCountry: "IN",
          },
        },
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "degree",
            name: "B.Tech in Computer Science and Engineering",
            recognizedBy: {
              "@type": "EducationalOrganization",
              name: "GL Bajaj Institute of Technology and Management",
            },
          },
        ],
        sameAs: [
          ...profileLinks,
          "https://github.com/Gaurbhati9310-ui",
          "https://www.linkedin.com/in/gaurav-bhati-12a690362/",
          "https://leetcode.com/u/Gaur_bhati9310/",
          "https://www.codechef.com/users/gaur_bhati9310",
          "https://codeforces.com/profile/Gaurav_Bhati",
        ].filter((val, idx, arr) => arr.indexOf(val) === idx),
        knowsAbout: [
          "Full-Stack Web Development",
          "Java",
          "Spring Boot",
          "Next.js",
          "React",
          "Node.js",
          "C++",
          "Python",
          "Data Structures and Algorithms",
          "AI-Assisted Applications",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: `${heroConfig.name} — Portfolio`,
        description: siteConfig.description,
        publisher: {
          "@id": `${siteConfig.url}/#person`,
        },
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
