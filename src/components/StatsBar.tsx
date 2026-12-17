import { Briefcase, Code2, MapPin, Zap } from "lucide-react";

const ITEMS = [
  {
    icon: Briefcase,
    title: "3+",
    subtitle: "Projects Shipped",
  },
  {
    icon: Code2,
    title: "Fullstack",
    subtitle: "Backend • Frontend",
  },
  {
    icon: Zap,
    title: "Focus",
    subtitle: "Reliable & Scalable",
  },
  {
    icon: MapPin,
    title: "Indonesia",
    subtitle: "Banda Naira",
  },
];

export const StatsBar = () => {
  return (
    <div className="border-y border-border/70 bg-border/70">
      <div className="grid grid-cols-1 gap-px bg-border/70 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map(({ icon: Icon, title, subtitle }) => (
          <div
            key={title}
            className="flex min-h-[104px] items-center gap-4 bg-background px-6 py-5 lg:px-8"
          >
            <Icon className="h-[34px] w-[34px] flex-shrink-0 text-primary" />
            <div className="min-w-0">
              <p className="text-[20px] font-bold leading-tight text-foreground">
                {title}
              </p>
              <p className="text-sm text-dim mt-0.5">{subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
