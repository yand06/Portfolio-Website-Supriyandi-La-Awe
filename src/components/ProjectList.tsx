import { AnimatedSection } from "@/components/AnimatedSection";
import { AnimatedGridItem } from "@/components/AnimatedGrid";
import type { Project } from "@/types";
import uiDesktop from "@/assets/UI-in-Desktop.png";
import { ProjectItem, type ProjectCardData } from "./ProjectItem";

interface ProjectListProps {
  projects: Project[];
}

const REPO_URL = "https://github.com/yand06?tab=repositories";

export const ProjectList = ({ projects }: ProjectListProps) => {
  const cashFlow = projects.find((project) => project.id === "2");
  const employeeSelection = projects.find((project) => project.id === "4");

  const cards: ProjectCardData[] = [
    {
      title: "Cash Flow Management System",
      description:
        "A personal finance app to track daily expenses, budgeting, and savings goals.",
      tags: ["React", "Spring Boot", "PostgreSQL"],
      href: cashFlow?.githubUrl || REPO_URL,
      thumbnail:
        cashFlow?.heroImage ||
        "https://raw.githubusercontent.com/yand06/Tracker-Cash-Flow-Desktop-App/refs/heads/main/UI/DASHBOARD.png",
    },
    {
      title: "Buy Tracker Sheet",
      description:
        "A simple application to manage and analyze buy/sell records for trading activities.",
      tags: ["React", "Spring Boot", "PostgreSQL"],
      href: REPO_URL,
      thumbnail: uiDesktop,
    },
    {
      title: "Employee Selection Decision Support",
      description:
        "A web-based DSS to help the HR team make objective and consistent employee selections.",
      tags: ["React", "Spring Boot", "PostgreSQL"],
      href: employeeSelection?.githubUrl || REPO_URL,
      thumbnail:
        employeeSelection?.heroImage ||
        "https://raw.githubusercontent.com/yand06/SPK-Karyawan-Terbaik-Desktop-App/refs/heads/main/UI/MENU-UTAMA.png",
    },
  ];

  return (
    <section id="projects" className="py-16">
      <AnimatedSection threshold={0.1}>
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="badge-section mb-4">Projects</span>
            <h2 className="text-[32px] font-bold leading-tight text-foreground">
              Selected Projects
            </h2>
          </div>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-fit items-center text-[15px] font-medium text-primary transition-colors hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
          >
            View All Projects →
          </a>
        </div>
      </AnimatedSection>

      <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, index) => (
          <AnimatedGridItem key={card.title} index={index} className="h-full">
            <ProjectItem project={card} />
          </AnimatedGridItem>
        ))}
      </div>
    </section>
  );
};
