import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/types";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export const TestimonialCard = ({ testimonial }: TestimonialCardProps) => {
  const subtitle = testimonial.company
    ? `${testimonial.role} · ${testimonial.company}`
    : testimonial.role;

  return (
    <div className="flex h-full min-h-[176px] flex-col rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50 hover:bg-secondary/50">
      <Quote className="mb-1 h-6 w-6 text-primary" aria-hidden="true" />

      <blockquote className="mb-3 flex-1 text-[16px] leading-tight text-foreground">
        &ldquo;{testimonial.content}&rdquo;
      </blockquote>

      <div className="flex items-center justify-between gap-3 border-t border-border/70 pt-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-full bg-active-surface text-sm font-semibold text-primary">
            {getInitials(testimonial.name)}
          </div>
          <div className="min-w-0">
            <p className="truncate text-[14px] font-bold text-foreground">
              {testimonial.name}
            </p>
            <p className="truncate text-[13px] text-dim">{subtitle}</p>
          </div>
        </div>

        {testimonial.rating ? (
          <div
            role="img"
            className="flex flex-shrink-0 gap-0.5"
            aria-label={`${testimonial.rating} out of 5 stars`}
          >
            {Array.from({ length: testimonial.rating }).map((_, index) => (
              <Star
                key={index}
                className="h-3.5 w-3.5 fill-[#FACC15] text-[#FACC15]"
              />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
};
