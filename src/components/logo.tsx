import Image from "next/image";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/logo-mark";

export function Logo({ className, dark = false }: { className?: string; dark?: boolean }) {
  if (!dark) {
    return (
      <Image
        src="/images/logo.png"
        alt="Contabilidade Minotto"
        width={1024}
        height={314}
        priority
        sizes="130px"
        className={cn("h-10 w-auto", className)}
      />
    );
  }

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <LogoMark className="h-9 w-9 shrink-0 text-white" />
      <span className="leading-none">
        <span className="block font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">
          Contabilidade
        </span>
        <span className="block font-heading text-xl font-bold uppercase tracking-tight text-white">
          Minotto
        </span>
      </span>
    </div>
  );
}
