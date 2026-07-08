import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Mail, Users2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { services } from "@/lib/services-data";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Conheça os 4 núcleos de serviço da Contabilidade Minotto em Criciúma/SC: Contábil, Fiscal, Trabalhista e Societária, cada um com equipe especializada dedicada.",
};

export default function ServicosPage() {
  return (
    <>
      <section className="bg-white pb-12 pt-10 sm:pb-20 sm:pt-24">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Serviços"
              title="4 núcleos especializados, uma só contabilidade"
              description="Organizamos nosso atendimento em quatro núcleos, cada um com equipe e e-mail dedicados, para dar clareza e agilidade ao seu negócio."
              className="mx-0"
            />
          </Reveal>
          <Reveal delay={100} variant="scale">
            <div className="group overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/organizacao-financeira.png"
                alt="Organização financeira e relatórios contábeis"
                width={1536}
                height={1024}
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="h-64 w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105 sm:h-80"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-4 sm:py-8">
        <div className="container-page space-y-12 pb-14 sm:space-y-24 sm:pb-28">
          {services.map((service, index) => (
            <div
              key={service.slug}
              id={service.slug}
              className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <Reveal
                className={index % 2 === 1 ? "lg:order-2" : ""}
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <service.icon size={28} />
                </span>
                <h2 className="mt-6 font-heading text-2xl font-semibold text-primary sm:text-3xl">
                  {service.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <Button href="/contato" variant="secondary" className="mt-7">
                  Falar sobre este serviço
                  <ArrowRight size={16} />
                </Button>
              </Reveal>

              <Reveal delay={120} className={index % 2 === 1 ? "lg:order-1" : ""}>
                <div className="rounded-2xl border border-border bg-white p-8 shadow-sm">
                  <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-sm text-primary/80">
                        <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-success" />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-border pt-6">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary/50">
                      <Users2 size={14} />
                      Equipe do núcleo
                    </p>
                    <ul className="mt-3 space-y-2">
                      {service.team.map((member) => (
                        <li key={member.name} className="text-sm text-primary/80">
                          <span className="font-medium">{member.name}</span>
                          <span className="text-muted-foreground"> — {member.role}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={`mailto:${service.email}`}
                      className="mt-4 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-accent hover:underline"
                    >
                      <Mail size={15} />
                      {service.email}
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20 lg:py-24">
        <div className="container-page">
          <Reveal>
            <div className="rounded-2xl bg-primary px-6 py-10 text-center sm:px-16 sm:py-14">
              <h2 className="font-heading text-2xl font-semibold text-white text-balance sm:text-3xl">
                Não sabe qual serviço sua empresa precisa?
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-white/70">
                Fale com a gente e receba uma recomendação personalizada, sem compromisso.
              </p>
              <div className="mt-7 flex justify-center">
                <Button href="/contato" variant="light" size="lg">
                  Solicitar diagnóstico gratuito
                  <ArrowRight size={18} />
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
