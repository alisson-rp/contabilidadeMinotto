import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/brand-icons";
import { Logo } from "@/components/logo";
import { siteConfig } from "@/lib/site-config";

const serviceLinks = [
  { label: "Contábil", href: "/servicos#contabil" },
  { label: "Fiscal", href: "/servicos#fiscal" },
  { label: "Trabalhista", href: "/servicos#trabalhista" },
  { label: "Societária", href: "/servicos#societaria" },
];

const toolLinks = [
  { label: "Simulador Simples Nacional", href: "/ferramentas/simples-nacional" },
  { label: "Calendário de obrigações fiscais", href: "/ferramentas/calendario-fiscal" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-primary text-white">
      <div className="container-page grid gap-8 py-12 sm:grid-cols-2 sm:gap-12 sm:py-16 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="inline-block rounded-xl bg-white px-4 py-2.5">
            <Logo />
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
            {siteConfig.description}
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-white/10 transition-colors duration-200 hover:bg-white/20"
            >
              <FacebookIcon size={18} />
            </a>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg bg-white/10 transition-colors duration-200 hover:bg-white/20"
            >
              <InstagramIcon size={18} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white/50">
            Serviços
          </h3>
          <ul className="mt-5 space-y-3">
            {serviceLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="link-underline cursor-pointer text-sm text-white/80 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white/50">
            Ferramentas
          </h3>
          <ul className="mt-5 space-y-3">
            {toolLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="link-underline cursor-pointer text-sm text-white/80 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white/50">
            Contato
          </h3>
          <ul className="mt-5 space-y-4 text-sm text-white/80">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-accent-light" />
              <span>
                {siteConfig.address.street}
                <br />
                {siteConfig.address.district}, {siteConfig.address.city}/{siteConfig.address.state} —{" "}
                {siteConfig.address.zip}
              </span>
            </li>
            <li>
              <a
                href={siteConfig.phoneHref}
                className="flex cursor-pointer items-center gap-3 hover:text-white"
              >
                <Phone size={18} className="shrink-0 text-accent-light" />
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex cursor-pointer items-center gap-3 hover:text-white"
              >
                <Mail size={18} className="shrink-0 text-accent-light" />
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock size={18} className="mt-0.5 shrink-0 text-accent-light" />
              {siteConfig.hours}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/50 sm:flex-row">
          <p>
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <p>CRC ativo — atendimento em todo o Brasil</p>
        </div>
      </div>
    </footer>
  );
}
