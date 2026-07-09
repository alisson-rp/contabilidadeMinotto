import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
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
