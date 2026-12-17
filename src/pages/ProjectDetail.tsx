import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/AnimatedSection";
import { AnimatedGridItem } from "@/components/AnimatedGrid";
import { ImageLightbox } from "@/components/ImageLightbox"; // Import
import type { Project } from "@/types";
import { Footer } from "@/components/Footer";
import { TopBar } from "@/components/TopBar";

interface ProjectDetailProps {
  projects: Project[];
}

export const ProjectDetail = ({ projects }: ProjectDetailProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === id);

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (!project) {
      document.title = "Project Not Found — Supriyandi La Awe";
      return;
    }
    document.title = `${project.title} — Supriyandi La Awe`;
    return () => {
      document.title = "Supriyandi La Awe - Fullstack Developer Portfolio";
    };
  }, [project]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">
            Project Not Found
          </h1>
          <Button onClick={() => navigate("/")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  // Handler untuk buka lightbox
  const handleImageClick = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  // Handler untuk navigasi gambar
  const handleNavigate = (index: number) => {
    setCurrentImageIndex(index);
  };

  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl !== "#");
  const hasGithubUrl = Boolean(project.githubUrl && project.githubUrl !== "#");
  const hasLinks = hasLiveUrl || hasGithubUrl;
  const projectIndex = projects.findIndex((p) => p.id === project.id);
  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <main className="container mx-auto px-4 py-8 pb-24 md:pb-8 max-w-6xl pt-24">
        {/* Header Section */}
        <AnimatedSection threshold={0.1}>
          <Button
            variant="ghost"
            onClick={() => navigate("/#projects")}
            className="mb-8 hover-glow group"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Projects
          </Button>

          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">
            {project.title}
          </h1>
          {project.subtitle && (
            <p className="text-xl text-muted-foreground mb-6">
              {project.subtitle}
            </p>
          )}

          {hasLinks && (
            <div className="flex flex-wrap gap-4 mb-8">
              {hasLiveUrl && (
                <Button asChild className="hover-glow group">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Live
                    <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
              )}
              {hasGithubUrl && (
                <Button asChild variant="outline" className="hover-glow group">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    View Code
                  </a>
                </Button>
              )}
            </div>
          )}
        </AnimatedSection>

        {/* Hero Image - Clickable */}
        {project.heroImage && (
          <AnimatedSection
            threshold={0.2}
            animationType="scale"
            className="mb-16"
          >
            <button
              type="button"
              onClick={() => handleImageClick(0)}
              aria-label={`View ${project.title} hero image larger`}
              className="block w-full bg-card rounded-sm shadow-lg overflow-hidden border border-border cursor-pointer hover:shadow-xl transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <img
                src={project.heroImage}
                alt={`${project.title} — hero image`}
                className="w-full h-auto"
              />
            </button>
          </AnimatedSection>
        )}

        {/* Overview Section */}
        {project.overview && (
          <AnimatedSection threshold={0.3} className="mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Overview
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {project.overview}
            </p>
          </AnimatedSection>
        )}

        {/* Technologies Used */}
        {project.technologies && project.technologies.length > 0 && (
          <AnimatedSection threshold={0.3} className="mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Technologies Used
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {project.technologies.map((tech, index) => (
                <AnimatedGridItem
                  key={tech}
                  index={index}
                  className="bg-card border border-border rounded-xl p-4 text-center hover-lift"
                >
                  <p className="font-semibold text-foreground">{tech}</p>
                </AnimatedGridItem>
              ))}
            </div>
          </AnimatedSection>
        )}

        {/* Key Features */}
        {project.features && project.features.length > 0 && (
          <AnimatedSection threshold={0.3} className="mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Key Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {" "}
              {/* ✅ FIXED */}
              {project.features.map((feature, index) => (
                <AnimatedGridItem
                  key={index}
                  index={index}
                  className="bg-card border border-border rounded-xl p-6 hover-lift"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <p className="text-foreground text-sm md:text-base break-words">
                      {" "}
                      {feature}
                    </p>
                  </div>
                </AnimatedGridItem>
              ))}
            </div>
          </AnimatedSection>
        )}

        {/* Screenshots Gallery - Clickable */}
        {project.screenshots && project.screenshots.length > 0 && (
          <AnimatedSection threshold={0.3} className="mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-6">Gallery</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {project.screenshots.map((screenshot, index) => (
                <AnimatedGridItem
                  key={screenshot}
                  index={index}
                  className="bg-card rounded-sm shadow-md overflow-hidden border border-border hover-lift group"
                >
                  <button
                    type="button"
                    onClick={() => handleImageClick(index + 1)} // +1 karena heroImage di index 0
                    aria-label={`View ${project.title} screenshot ${index + 1} larger`}
                    className="relative block w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <img
                      src={screenshot}
                      alt={`${project.title} — screenshot ${index + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-black/0 group-hover:bg-black/10 group-focus-visible:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                      <span className="text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 text-sm font-medium">
                        Click to view
                      </span>
                    </span>
                  </button>
                </AnimatedGridItem>
              ))}
            </div>
          </AnimatedSection>
        )}

        {/* Project Reflection */}
        {project.reflection && (
          <AnimatedSection threshold={0.3} className="mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Reflection
            </h2>
            <div className="bg-secondary/30 border border-border rounded-xl p-8">
              <p className="text-lg text-muted-foreground leading-relaxed italic">
                {project.reflection}
              </p>
            </div>
          </AnimatedSection>
        )}
      </main>

      <nav
        aria-label="Project navigation"
        className="container mx-auto px-4 max-w-6xl mb-16 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
      >
        {prevProject ? (
          <Link
            to={`/projects/${prevProject.id}`}
            className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 hover:bg-secondary/50 transition-smooth min-h-[44px]"
          >
            <ArrowLeft className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-smooth flex-shrink-0" />
            <span className="text-left">
              <span className="block text-xs text-muted-foreground">
                Previous
              </span>
              <span className="block text-sm font-semibold text-foreground line-clamp-1">
                {prevProject.title}
              </span>
            </span>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}

        {nextProject && (
          <Link
            to={`/projects/${nextProject.id}`}
            className="group flex items-center justify-end gap-3 rounded-xl border border-border bg-card p-4 hover:bg-secondary/50 transition-smooth min-h-[44px]"
          >
            <span className="text-right">
              <span className="block text-xs text-muted-foreground">Next</span>
              <span className="block text-sm font-semibold text-foreground line-clamp-1">
                {nextProject.title}
              </span>
            </span>
            <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-smooth flex-shrink-0" />
          </Link>
        )}
      </nav>

      <div className="container mx-auto px-4 max-w-4xl">
        <Footer />
      </div>

      {/* Image Lightbox Modal */}
      {(project.heroImage || project.screenshots) && (
        <ImageLightbox
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          images={[
            ...(project.heroImage ? [project.heroImage] : []),
            ...(project.screenshots || []),
          ]}
          currentIndex={currentImageIndex}
          onNavigate={handleNavigate}
          alt={project.title}
        />
      )}
    </div>
  );
};
