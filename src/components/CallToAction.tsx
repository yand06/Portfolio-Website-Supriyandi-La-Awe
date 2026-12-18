import { Briefcase, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoImg from "@/assets/MY LOGO.png";

interface CallToActionProps {
  email: string;
}

export const CallToAction = ({ email }: CallToActionProps) => {
  const handleHireMe = () => {
    window.open(
      "https://fastwork.id/user/supriyandi",
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section id="contact" className="pt-16">
      <div className="relative min-h-[236px] overflow-hidden rounded-[32px] border border-primary/30 bg-[linear-gradient(115deg,#0F1820_0%,#0E1D22_55%,#0D2A2A_100%)] p-8 md:pr-12 md:pl-16">
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 260"
          preserveAspectRatio="none"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <filter id="cta-line-glow" x="-20%" y="-50%" width="140%" height="200%">
              <feGaussianBlur stdDeviation="10" />
            </filter>
          </defs>
          <path
            d="M420 250 C 640 190 760 120 1180 10"
            stroke="hsl(var(--primary))"
            strokeOpacity="0.16"
            strokeWidth="1.5"
          />
          <path
            d="M470 260 C 700 205 830 135 1200 40"
            stroke="hsl(var(--primary))"
            strokeOpacity="0.1"
            strokeWidth="1.5"
          />
          <path
            d="M420 250 C 640 190 760 120 1180 10"
            stroke="hsl(var(--primary))"
            strokeOpacity="0.16"
            strokeWidth="12"
            filter="url(#cta-line-glow)"
          />
        </svg>

        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="mb-3 text-[32px] font-bold leading-[1.15] text-[#F1F5F9] sm:text-[40px]">
              Let’s work <span className="text-primary">together.</span>
            </h2>
            <p className="mb-8 text-[18px] leading-relaxed text-[#B6BEC9]">
              Creating efficient and scalable solutions for a better future.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
              <Button
                asChild
                className="btn-glow h-[52px] w-full rounded-xl bg-primary px-6 text-[15px] font-semibold text-primary-foreground hover:bg-primary/90 sm:w-auto"
              >
                <a href={`mailto:${email}`}>
                  <Mail className="w-4 h-4" />
                  Start a Project →
                </a>
              </Button>
              <Button
                type="button"
                onClick={handleHireMe}
                variant="outline"
                className="h-[52px] w-full rounded-xl border border-white/20 bg-transparent px-6 text-[15px] font-semibold text-foreground transition-colors hover:border-primary/60 hover:bg-white/[0.08] sm:w-auto"
              >
                <Briefcase className="w-4 h-4" />
                Hire Me on Fastwork
              </Button>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="hidden h-[105px] w-[145px] flex-shrink-0 lg:block"
            style={{
              WebkitMaskImage: `url("${logoImg}")`,
              maskImage: `url("${logoImg}")`,
              WebkitMaskSize: "contain",
              maskSize: "contain",
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskPosition: "center",
              background:
                "linear-gradient(135deg, hsl(var(--primary)) 0%, #0f766e 100%)",
              filter: "drop-shadow(0 0 28px hsl(var(--primary) / 0.35))",
            }}
          />
        </div>
      </div>
    </section>
  );
};
