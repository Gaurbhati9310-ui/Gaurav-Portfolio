import { Container } from "@/components/container";
import { ExperienceSection } from "@/components/landing/experience-section";
import { SectionHeading } from "@/components/section-heading";
import { LiquidGlassCard } from "@/components/ui/liquid-glass";
import { education } from "@/config/education";
import { createPageMetadata, pageTitle } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: pageTitle("Work"),
  description:
    "Internships, bootcamps, virtual job simulations, and education of Gaurav Bhati.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <div className="space-y-12 pb-16 pt-8">
      <Container>
        <h1 className="text-3xl font-bold tracking-tight">Work</h1>
        <p className="mt-3 text-muted-foreground">
          Internships, bootcamps, and simulations where I&apos;ve built, shipped, and learned.
        </p>
      </Container>

      <ExperienceSection />

      <Container>
        <SectionHeading title="Education" uppercase />
        <div className="space-y-4">
          {education.map((edu) => (
            <LiquidGlassCard
              key={edu.school}
              glowIntensity="sm"
              shadowIntensity="sm"
              borderRadius="14px"
              blurIntensity="sm"
              className="p-5"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-foreground">
                    {edu.school}
                  </h3>
                  <p className="mt-1 text-sm text-secondary">{edu.degree}</p>
                </div>
                <div className="text-sm text-secondary sm:text-right">
                  <p>{edu.period}</p>
                  <p className="mt-0.5 font-medium text-foreground">{edu.grade}</p>
                </div>
              </div>
            </LiquidGlassCard>
          ))}
        </div>
      </Container>
    </div>
  );
}
