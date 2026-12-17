import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import type { Testimonial } from "@/types";
import { TestimonialCard } from "./TestimonialCard";

interface TestimonialListProps {
  testimonials: Testimonial[];
}

const CARD_GAP = 22;
const AUTOPLAY_DELAY = 3000;
const SCROLL_DURATION = 900;

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const TestimonialList = ({ testimonials }: TestimonialListProps) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const scrollSyncRef = useRef<number | undefined>(undefined);
  const animationRef = useRef<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [isAutoPaused, setIsAutoPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const maxIndex = Math.max(0, testimonials.length - visibleCount);

  useEffect(() => {
    const updateVisibleCount = () => {
      const width = window.innerWidth;
      setVisibleCount(width >= 1024 ? 3 : width >= 640 ? 2 : 1);
    };
    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    setCurrentIndex((index) => Math.min(index, maxIndex));
  }, [maxIndex]);

  useEffect(() => {
    return () => {
      window.clearTimeout(scrollSyncRef.current);
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const goToIndex = useCallback(
    (index: number) => {
      const scroller = scrollerRef.current;
      const clamped = Math.max(0, Math.min(index, maxIndex));
      setCurrentIndex(clamped);

      if (!scroller) return;
      const card = scroller.querySelector<HTMLElement>(
        "[data-testimonial-card]",
      );
      if (!card) return;

      const targetLeft = clamped * (card.offsetWidth + CARD_GAP);
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reduce) {
        scroller.scrollLeft = targetLeft;
        return;
      }

      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
      }

      const startLeft = scroller.scrollLeft;
      const distance = targetLeft - startLeft;
      if (distance === 0) return;

      const startTime = performance.now();
      const step = (now: number) => {
        const progress = Math.min((now - startTime) / SCROLL_DURATION, 1);
        scroller.scrollLeft =
          startLeft + distance * easeInOutCubic(progress);
        if (progress < 1) {
          animationRef.current = requestAnimationFrame(step);
        } else {
          animationRef.current = null;
        }
      };

      animationRef.current = requestAnimationFrame(step);
    },
    [maxIndex],
  );

  useEffect(() => {
    if (
      maxIndex === 0 ||
      isAutoPaused ||
      isHovered ||
      isTouching ||
      prefersReducedMotion
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      goToIndex(currentIndex >= maxIndex ? 0 : currentIndex + 1);
    }, AUTOPLAY_DELAY);

    return () => window.clearTimeout(timer);
  }, [
    currentIndex,
    goToIndex,
    isAutoPaused,
    isHovered,
    isTouching,
    maxIndex,
    prefersReducedMotion,
  ]);

  const handleScroll = () => {
    window.clearTimeout(scrollSyncRef.current);
    scrollSyncRef.current = window.setTimeout(() => {
      const scroller = scrollerRef.current;
      if (!scroller) return;
      const card = scroller.querySelector<HTMLElement>(
        "[data-testimonial-card]",
      );
      if (!card) return;
      const step = card.offsetWidth + CARD_GAP;
      const nextIndex = Math.round(scroller.scrollLeft / step);
      setCurrentIndex(Math.max(0, Math.min(nextIndex, maxIndex)));
    }, 120);
  };

  if (testimonials.length === 0) {
    return null;
  }

  const showControls = maxIndex > 0;

  return (
    <section
      id="testimonials"
      className="py-16"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsTouching(true)}
      onTouchEnd={() => setIsTouching(false)}
      onTouchCancel={() => setIsTouching(false)}
    >
      <AnimatedSection threshold={0.1}>
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="badge-section mb-4">Testimonials</span>
            <h2 className="text-[32px] font-bold leading-tight text-foreground">
              What People Say
            </h2>
          </div>

          {showControls && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsAutoPaused((paused) => !paused)}
                aria-label={
                  isAutoPaused
                    ? "Play testimonial autoplay"
                    : "Pause testimonial autoplay"
                }
                aria-pressed={isAutoPaused}
                className="grid h-[38px] w-[38px] place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:bg-secondary/70 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {isAutoPaused ? (
                  <Play className="h-[18px] w-[18px]" />
                ) : (
                  <Pause className="h-[18px] w-[18px]" />
                )}
              </button>
              <button
                type="button"
                onClick={() =>
                  goToIndex(currentIndex <= 0 ? maxIndex : currentIndex - 1)
                }
                aria-label="Previous testimonials"
                className="grid h-[38px] w-[38px] place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:bg-secondary/70 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <ChevronLeft className="h-[18px] w-[18px]" />
              </button>
              <button
                type="button"
                onClick={() =>
                  goToIndex(currentIndex >= maxIndex ? 0 : currentIndex + 1)
                }
                aria-label="Next testimonials"
                className="grid h-[38px] w-[38px] place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:bg-secondary/70 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <ChevronRight className="h-[18px] w-[18px]" />
              </button>
            </div>
          )}
        </div>
      </AnimatedSection>

      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="flex gap-[22px] overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            data-testimonial-card
            className="w-full shrink-0 sm:w-[calc((100%-22px)/2)] lg:w-[calc((100%-44px)/3)]"
          >
            <TestimonialCard testimonial={testimonial} />
          </div>
        ))}
      </div>
    </section>
  );
};
