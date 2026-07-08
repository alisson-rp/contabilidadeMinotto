import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calculator, CalendarClock } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Ferramentas gratuitas",
  description:
    "Ferramentas gratuitas da Contabilidade Minotto: simulador do Simples Nacional e calendário de obrigações fiscais.",
};

const tools = [
  {
    href: "/ferramentas/simples-nacional",
    icon: Calculator,
    title: "Simulador do Simples Nacional",
    description:
      "Estime a alíquota efetiva e o valor de imposto devido com base no faturamento e anexo da sua empresa.",
  },
  {
    href: "/ferramentas/calendario-fiscal",
    icon: CalendarClock,
    title: "Calendário de obrigações fiscais",
    description:
      "Veja os próximos prazos de DAS, FGTS, INSS, DCTFWeb e outras obrigações recorrentes.",
  },
];

export default function FerramentasPage() {
  return (
    <section className="bg-white py-12 sm:py-24">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Ferramentas"
              title="Ferramentas gratuitas para sua empresa"
              description="Criamos calculadoras e utilitários gratuitos para ajudar você a entender melhor a carga tributária e as obrigações fiscais do seu negócio."
              className="mx-0"
            />
          </Reveal>
          <Reveal delay={100} variant="scale">
            <div className="group overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/ferramentas.png"
                alt="Ferramentas de cálculo e organização fiscal"
                width={1536}
                height={1024}
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="h-64 w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105 sm:h-80"
              />
            </div>
          </Reveal>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-2">
          {tools.map((tool, i) => (
            <Reveal key={tool.href} delay={i * 100}>
              <Link
                href={tool.href}
                className="group flex h-full cursor-pointer flex-col rounded-xl border border-border bg-background p-8 shadow-sm transition-all duration-200 ease-out-soft hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent-soft text-accent transition-colors duration-200 group-hover:bg-accent group-hover:text-white">
                  <tool.icon size={24} />
                </span>
                <h2 className="mt-5 font-heading text-xl font-semibold text-primary">
                  {tool.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {tool.description}
                </p>
                <span className="link-underline mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary">
                  Acessar ferramenta <ArrowRight size={15} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
