import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock, MessageCircle, UserRound } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";
import { siteConfig, whatsappHref } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a Contabilidade Minotto em Criciúma/SC por telefone, e-mail, WhatsApp ou formulário. Atendimento de segunda a sexta, das 8h às 18h.",
};

const mapQuery = encodeURIComponent(
  `${siteConfig.address.street}, ${siteConfig.address.district}, ${siteConfig.address.city} - ${siteConfig.address.state}`,
);

export default function ContatoPage() {
  return (
    <section className="bg-white py-12 sm:py-24">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Contato
          </span>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-primary text-balance sm:text-4xl">
            Vamos conversar sobre a contabilidade da sua empresa
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Preencha o formulário ou use um dos nossos canais diretos. Respondemos em até 24h
            úteis.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-5 lg:gap-16">
          <Reveal className="lg:col-span-3">
            <div className="rounded-2xl border border-border bg-background p-6 sm:p-10">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-2">
            <div className="flex h-full flex-col gap-3 sm:gap-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex cursor-pointer items-center gap-4 rounded-xl border border-border p-4 transition-colors duration-200 hover:border-[#25D366]/40 hover:bg-[#25D366]/5 sm:p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#25D366] text-white sm:h-11 sm:w-11">
                  <MessageCircle size={20} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-primary">WhatsApp</p>
                  <p className="text-sm text-muted-foreground">Resposta rápida em minutos</p>
                </div>
              </a>

              <a
                href={siteConfig.phoneHref}
                className="flex cursor-pointer items-center gap-4 rounded-xl border border-border p-4 transition-colors duration-200 hover:border-primary/30 hover:bg-muted sm:p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent sm:h-11 sm:w-11">
                  <Phone size={20} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-primary">Telefone</p>
                  <p className="text-sm text-muted-foreground">{siteConfig.phone}</p>
                </div>
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="flex cursor-pointer items-center gap-4 rounded-xl border border-border p-4 transition-colors duration-200 hover:border-primary/30 hover:bg-muted sm:p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent sm:h-11 sm:w-11">
                  <Mail size={20} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-primary">E-mail</p>
                  <p className="text-sm text-muted-foreground">{siteConfig.email}</p>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-xl border border-border p-4 sm:p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent sm:h-11 sm:w-11">
                  <MapPin size={20} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-primary">Endereço</p>
                  <p className="text-sm text-muted-foreground">
                    {siteConfig.address.street} — {siteConfig.address.district}
                    <br />
                    {siteConfig.address.city}/{siteConfig.address.state} — {siteConfig.address.zip}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-xl border border-border p-4 sm:p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent sm:h-11 sm:w-11">
                  <Clock size={20} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-primary">Horário de atendimento</p>
                  <p className="text-sm text-muted-foreground">{siteConfig.hours}</p>
                </div>
              </div>

              <div className="min-h-[160px] flex-1 overflow-hidden rounded-xl border border-border sm:min-h-[220px]">
                <iframe
                  title="Mapa de localização"
                  src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                  className="h-full min-h-[160px] w-full sm:min-h-[220px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={160} className="mx-auto mt-12 max-w-4xl sm:mt-16">
          <h2 className="text-center font-heading text-lg font-semibold text-primary">
            Prefere falar direto com um dos nossos contadores?
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {siteConfig.directContacts.map((contact) => (
              <a
                key={contact.name}
                href={`tel:+55${contact.phone.replace(/\D/g, "")}`}
                className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-border p-5 text-center transition-colors duration-200 hover:border-primary/30 hover:bg-muted"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <UserRound size={20} />
                </span>
                <p className="text-sm font-semibold text-primary">{contact.name}</p>
                <p className="text-xs text-muted-foreground">{contact.role}</p>
                <p className="text-sm font-medium text-accent">{contact.phone}</p>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
