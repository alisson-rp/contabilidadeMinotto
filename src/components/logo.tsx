import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/logo-mark";

export function Logo({ className, dark = false }: { className?: string; dark?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <LogoMark className={cn("h-9 w-9 shrink-0", dark ? "text-white" : "text-primary")} />
      <span className="leading-none">
        <span
          className={cn(
            "block font-heading text-[10px] font-semibold uppercase tracking-[0.22em]",
            dark ? "text-white/70" : "text-primary/60",
          )}
        >
          Contabilidade
        </span>
        <span
          className={cn(
            "block font-heading text-xl font-bold uppercase tracking-tight",
            dark ? "text-white" : "text-primary",
          )}
        >
          Minotto
        </span>
      </span>
    </div>
  );
}
