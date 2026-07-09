import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Wrench } from "lucide-react";
import { siteConfig, whatsappHref } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Estamos em manutenção",
  description: `${siteConfig.name} está passando por uma atualização rápida para melhorar sua experiência.`,
  robots: { index: false, follow: false },
};

export default function ManutencaoPage() {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-primary px-6 py-16 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-accent/10 blur-3xl animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-secondary/20 blur-3xl animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.04)_0%,_transparent_70%)]"
      />

      <div className="relative z-10 flex w-full max-w-xl flex-col items-center text-center animate-fade-up">
        <div className="rounded-2xl bg-white p-4 shadow-xl sm:p-5">
          <Image
            src="/images/logo.png"
            alt={siteConfig.name}
            width={1024}
            height={314}
            priority
            sizes="200px"
            className="h-12 w-auto sm:h-14"
          />
        </div>

        <div className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent-light">
          <Wrench size={14} className="text-accent-light" />
          Manutenção programada
        </div>

        <h1 className="mt-6 font-heading text-3xl font-bold text-balance sm:text-4xl lg:text-5xl">
          Estamos em manutenção para melhorar sua experiência
        </h1>

        <p className="mt-5 max-w-md text-base leading-relaxed text-white/70 sm:text-lg">
          Voltamos em breve com um site ainda melhor. Agradecemos a sua paciência.
        </p>

        <div className="mt-10 flex items-center gap-2 text-sm text-white/60">
          <Clock size={16} />
          <span>Previsão de retorno em breve</span>
        </div>

        <div className="mt-8 h-px w-24 bg-white/15" />

        <p className="mt-8 text-sm text-white/60">
          Precisa falar com a gente agora?
        </p>
        <div className="mt-3 flex flex-col items-center gap-3 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 ease-out-soft hover:-translate-y-0.5 hover:bg-accent-light hover:shadow-lg"
          >
            Falar no WhatsApp
          </a>
          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white/20 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 ease-out-soft hover:border-white/40 hover:bg-white/5"
          >
            {siteConfig.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
