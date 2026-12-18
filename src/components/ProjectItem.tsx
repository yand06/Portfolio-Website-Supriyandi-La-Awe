import { ExternalLink } from "lucide-react";

export interface ProjectCardData {
  title: string;
  description: string;
  tags: string[];
  href: string;
  thumbnail: string;
}

interface ProjectItemProps {
  project: ProjectCardData;
}

const TAG_STYLES: Record<string, string> = {
  Java: "border-orange-500/30 bg-orange-500/10 text-orange-700 dark:border-orange-400/25 dark:bg-orange-400/10 dark:text-orange-300",
  MySQL:
    "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300",
  JDBC:
    "border-slate-400/30 bg-slate-400/10 text-slate-700 dark:border-slate-400/25 dark:bg-slate-400/10 dark:text-slate-300",
  JasperReports:
    "border-violet-500/30 bg-violet-500/10 text-violet-700 dark:border-violet-400/25 dark:bg-violet-400/10 dark:text-violet-300",
  React:
    "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300",
  "Spring Boot":
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300",
  PostgreSQL:
    "border-slate-400/30 bg-slate-400/10 text-slate-700 dark:border-slate-400/25 dark:bg-slate-400/10 dark:text-slate-300",
};

export const ProjectItem = ({ project }: ProjectItemProps) => {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50 hover:bg-secondary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <div className="mb-4 h-[140px] overflow-hidden rounded-lg bg-secondary">
        <img
          src={project.thumbnail}
          alt={`${project.title} preview`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <h3 className="text-[18px] font-bold text-foreground mb-2 transition-colors group-hover:text-primary">
        {project.title}
      </h3>

      <p className="mb-5 flex-1 text-sm leading-relaxed text-dim">
        {project.description}
      </p>

      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`rounded-full border px-2.5 py-1 text-xs font-medium ${
                TAG_STYLES[tag] ?? "border-border bg-secondary text-muted-foreground"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
        <ExternalLink className="h-[18px] w-[18px] flex-shrink-0 text-dim transition-colors group-hover:text-primary" />
      </div>
    </a>
  );
};
