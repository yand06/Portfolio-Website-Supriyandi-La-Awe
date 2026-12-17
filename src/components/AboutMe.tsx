import {
  Monitor,
  Server,
  Cloud,
  Settings,
  Download,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/AnimatedSection";
import { AnimatedGridItem } from "@/components/AnimatedGrid";

interface SkillItemProps {
  skill: {
    icon: React.ElementType;
    title: string;
    description: string;
    active?: boolean;
  };
  index: number;
}

const SkillItem = ({ skill, index }: SkillItemProps) => {
  return (
    <AnimatedGridItem
      index={index}
      className={`flex h-full min-h-[104px] items-center gap-3 rounded-xl border p-4 transition-colors hover:border-primary/60 hover:bg-[hsl(var(--active-surface))] ${
        skill.active
          ? "border-primary/60 bg-active-surface"
          : "border-border bg-card"
      }`}
    >
      <skill.icon className="h-7 w-7 flex-shrink-0 text-primary" />
      <div className="min-w-0">
        <h3 className="text-[16px] font-bold leading-snug text-foreground mb-0.5">
          {skill.title}
        </h3>
        <p className="text-sm leading-snug text-dim">
          {skill.description}
        </p>
      </div>
    </AnimatedGridItem>
  );
};

export const AboutMe = () => {
  const skills = [
    {
      icon: Monitor,
      title: "Frontend",
      description: "React, TypeScript, Tailwind CSS",
    },
    {
      icon: Server,
      title: "Backend",
      description: "Java, Spring Boot, JPA, PostgreSQL",
      active: true,
    },
    {
      icon: Cloud,
      title: "DevOps & Cloud",
      description: "Docker, AWS, Tencent Cloud",
    },
    {
      icon: Settings,
      title: "Tools",
      description: "Git, Maven, DBeaver, n8n, VS Code",
    },
  ];

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="about" className="py-16">
      <div className="grid gap-12 lg:grid-cols-[47fr_53fr] lg:items-start">
        <AnimatedSection threshold={0.1}>
          <span className="badge-section mb-5">About Me</span>
          <h2 className="text-[36px] font-bold leading-[42px] text-foreground mb-5">
            Turning business needs
            <br />
            into working solutions.
          </h2>
          <p className="text-[16px] leading-[26px] text-muted-foreground mb-7">
            I'm a dedicated developer with a strong interest in building robust
            and scalable web applications. I enjoy solving real-world problems,
            collaborating with teams, and continuously learning new
            technologies.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Button
              asChild
              variant="outline"
              className="h-[52px] w-full rounded-xl border border-foreground/30 bg-transparent px-6 text-[15px] font-semibold text-foreground transition-colors hover:border-primary/60 hover:bg-secondary/70 sm:w-auto"
            >
              <a
                href="https://drive.google.com/file/d/1gfIXAb1eDbCpyJdg6m3z_29u8LRTMXbQ/preview"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download className="w-4 h-4" />
                Download CV
              </a>
            </Button>
            <Button
              type="button"
              onClick={scrollToContact}
              variant="outline"
              className="h-[52px] w-full rounded-xl border border-border bg-transparent px-6 text-[15px] font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-secondary/70 sm:w-auto"
            >
              <Mail className="w-4 h-4" />
              Contact Me
            </Button>
          </div>
        </AnimatedSection>

        <div className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2">
          {skills.map((skill, index) => (
            <SkillItem key={skill.title} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
