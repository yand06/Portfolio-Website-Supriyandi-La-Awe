import { ChevronRight, Code2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useTilt } from "@/hooks/use-tilt";
import type { Project } from "@/types";

interface ProjectItemProps {
  project: Project;
}

export const ProjectItem = ({ project }: ProjectItemProps) => {
  const { setRef, style, handleMouseMove, handleMouseLeave } = useTilt();
  const stack = project.techStack?.length
    ? project.techStack
    : project.technologies?.slice(0, 4) ?? [];

  return (
    <Link
      ref={setRef}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      to={`/projects/${project.id}`}
      className="block bg-card border border-border rounded-xl p-4 hover:bg-secondary/50 hover-lift hover-glow transition-smooth cursor-pointer group"
    >
      <div className="flex items-center gap-4">
        {project.heroImage ? (
          <div className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border border-border bg-secondary">
            <img
              src={project.heroImage}
              alt={`${project.title} preview`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
            <Code2 className="w-6 h-6 text-primary" />
          </div>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-smooth">
              {project.title}
            </h3>
            {project.category && (
              <span className="rounded-full border border-border bg-secondary/60 px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
                {project.category}
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
            {project.description}
          </p>
          {stack.length > 0 && (
            <p className="text-xs text-muted-foreground/90 line-clamp-1">
              {stack.join(" · ")}
            </p>
          )}
        </div>

        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-smooth flex-shrink-0" />
      </div>
    </Link>
  );
};
