import { Send, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Profile } from "@/types";
import avatarImg from "@/assets/avatar.jpg";

interface ProfileCardProps {
  profile: Profile;
}

export const ProfileCard = ({ profile }: ProfileCardProps) => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative">
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <filter id="hero-line-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
        </defs>
        <path
          d="M-40 540 C 240 500 520 420 760 280 C 940 172 1080 90 1240 30"
          stroke="hsl(var(--primary))"
          strokeOpacity="0.2"
          strokeWidth="1.5"
        />
        <path
          d="M-40 575 C 260 525 560 445 800 305 C 970 200 1100 125 1240 65"
          stroke="hsl(var(--primary))"
          strokeOpacity="0.1"
          strokeWidth="1.5"
        />
        <path
          d="M-40 540 C 240 500 520 420 760 280 C 940 172 1080 90 1240 30"
          stroke="hsl(var(--primary))"
          strokeOpacity="0.16"
          strokeWidth="14"
          filter="url(#hero-line-glow)"
        />
      </svg>

      <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="badge-section mb-6">Fullstack Developer</span>

          <h1 className="text-[36px] sm:text-[44px] lg:text-[52px] font-extrabold leading-[1.1] text-foreground mb-6">
            <span className="block">Building reliable</span>
            <span className="block">and user-friendly</span>
            <span className="block text-primary">digital products.</span>
          </h1>

          <p className="text-[17px] leading-[28px] text-muted-foreground max-w-[490px] mb-8">
            I'm Supriyandi La Awe, a developer who enjoys turning ideas into
            practical, scalable, and maintainable solutions — from the backend
            to the user experience.
          </p>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <Button
              asChild
              className="btn-glow h-[52px] w-full rounded-xl bg-primary px-6 text-[15px] font-semibold text-primary-foreground hover:bg-primary/90 sm:w-auto"
            >
              <a href={`mailto:${profile.email}`}>
                <Send className="w-4 h-4" />
                Get in Touch
              </a>
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => scrollTo("projects")}
              className="h-[52px] w-full rounded-xl border border-border bg-transparent px-6 text-[15px] font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-secondary/70 sm:w-auto"
            >
              <Github className="w-4 h-4" />
              View Projects
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[430px]">
          <svg
            viewBox="0 0 336 308"
            role="img"
            aria-label="Portrait of Supriyandi La Awe"
            className="relative z-10 h-auto w-full overflow-visible"
          >
            <defs>
              <clipPath id="hero-photo-clip">
                <path d="M84 30 L312 3 Q336 0 332 24 L288 281 Q284 305 260 305 L24 308 Q0 308 5 285 L55 56 Q60 33 84 30 Z" />
              </clipPath>
              <linearGradient id="hero-photo-overlay" x1="0" y1="0" x2="0" y2="1">
                <stop offset="55%" stopColor="#0B1018" stopOpacity="0" />
                <stop offset="100%" stopColor="#0B1018" stopOpacity="0.55" />
              </linearGradient>
            </defs>

            <path
              d="M84 30 L312 3 Q336 0 332 24 L288 281 Q284 305 260 305 L24 308 Q0 308 5 285 L55 56 Q60 33 84 30 Z"
              transform="translate(20 20)"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeOpacity="0.35"
              strokeWidth="1.4"
            />

            <image
              href={avatarImg}
              x="0"
              y="0"
              width="336"
              height="308"
              preserveAspectRatio="xMidYMid slice"
              clipPath="url(#hero-photo-clip)"
            />
            <rect
              x="0"
              y="0"
              width="336"
              height="308"
              fill="url(#hero-photo-overlay)"
              clipPath="url(#hero-photo-clip)"
            />
          </svg>

          <div className="absolute left-0 top-[65%] z-20 flex h-[80px] w-[90px] -translate-y-1/2 -rotate-6 items-center justify-center rounded-xl border border-primary/70 bg-card shadow-[0_0_30px_hsl(var(--primary)/0.3)] lg:-left-6">
            <span className="font-mono text-2xl font-bold text-primary">
              &lt;/&gt;
            </span>
          </div>

          <div className="absolute bottom-1 right-0 z-20 inline-flex items-center gap-2 rounded-full border border-border bg-card/95 px-4 py-2 text-sm font-medium text-foreground shadow-lg backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
            Available for work
          </div>
        </div>
      </div>
    </div>
  );
};
