import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface InfoCardProps {
  icon: LucideIcon;
  index?: string;
  title: string;
  description: string;
  className?: string;
}

export function InfoCard({ icon: Icon, index, title, description, className }: InfoCardProps) {
  return (
    <div
      className={cn(
        "group relative h-full rounded-xl border border-border p-7 transition-colors duration-300 ease-out-soft hover:border-accent/50",
        className,
      )}
    >
      {index && (
        <span className="absolute right-5 top-5 font-heading text-[11px] font-semibold tracking-wider text-primary/10 transition-colors duration-300 ease-out-soft group-hover:text-accent/40">
          {index}
        </span>
      )}
      <Icon
        size={22}
        className="text-accent transition-transform duration-300 ease-out-soft group-hover:-translate-y-0.5"
      />
      <h3 className="relative mt-4 inline-block font-heading text-base font-semibold text-primary">
        {title}
        <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 ease-out-soft group-hover:w-full" />
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
    </div>
  );
}
