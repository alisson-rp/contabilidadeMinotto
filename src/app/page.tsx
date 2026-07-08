import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Calculator,
  CalendarClock,
  ShieldCheck,
  Clock,
  Users,
  Award,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { CountUp } from "@/components/count-up";
import { InfoCard } from "@/components/info-card";
import { services } from "@/lib/services-data";
import { siteConfig, yearsInBusiness } from "@/lib/site-config";

const years = yearsInBusiness();

const stats = [
  { value: years, suffix: "+", label: "anos de tradição" },
  { value: siteConfig.team.total, suffix: "", label: "profissionais na equipe" },
  { value: 4, suffix: "", label: "núcleos especializados" },
  { value: 3, suffix: "", label: "gerações da família Minotto" },
];

const differentiators = [
  {
    icon: ShieldCheck,
    title: "Conformidade sem sustos",
    description: "Prazos e obrigações monitorados de perto — você nunca é pego de surpresa.",
  },
  {
    icon: Users,
    title: "Time dedicado por núcleo",
    description: "Contábil, Fiscal, Trabalhista e Societária — cada um com equipe própria.",
  },
  {
    icon: Clock,
    title: "Respostas rápidas",
    description: "Nosso diferencial está no atendimento e nas respostas ágeis ao seu chamado.",
  },
  {
    icon: Award,
    title: "Tradição de família",
    description: `Já são ${years} anos de história, hoje conduzidos pela segunda geração Minotto.`,
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white pb-14 pt-10 sm:pb-28 sm:pt-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent-soft blur-3xl animate-float-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-40 hidden h-80 w-80 rounded-full bg-primary/5 blur-3xl sm:block"
        />

        <div className="container-page relative grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary/70">
                Tradição desde {siteConfig.foundedYear} — Criciúma/SC
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 font-heading text-3xl font-semibold leading-[1.15] tracking-tight text-primary text-balance sm:text-5xl lg:text-[3.25rem]">
                Dedicação, responsabilidade e competência a serviço da sua empresa
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
                Atuamos com qualidade e eficácia, focando na satisfação e nos resultados
                positivos para sua empresa. Nosso diferencial está no atendimento e nas
                respostas rápidas.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Button href="/contato" size="lg">
                  Fale com um especialista
                  <ArrowRight size={18} />
                </Button>
                <Button href="/servicos" variant="secondary" size="lg">
                  Ver nossos serviços
                </Button>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
                {["Sem burocracia", "Atendimento humano", "Prazos garantidos"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-success" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="relative">
            <Reveal delay={200} variant="scale">
              <div className="group mx-auto max-w-md overflow-hidden rounded-2xl shadow-xl">
                <Image
                  src="/images/escritorio-moderno.png"
                  alt="Escritório moderno da Contabilidade Minotto"
                  width={1536}
                  height={1024}
                  priority
                  sizes="(min-width: 640px) 448px, 100vw"
                  className="h-64 w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105 sm:h-72"
                />
              </div>
            </Reveal>
            <Reveal
              delay={340}
              className="relative mx-auto -mt-10 max-w-md rounded-2xl border border-border bg-white p-8 shadow-xl"
            >
              <p className="font-heading text-sm font-semibold uppercase tracking-wider text-accent">
                Uma história de família
              </p>
              <p className="mt-3 font-heading text-4xl font-bold text-primary">
                <CountUp end={years} suffix=" anos" />
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                de tradição contábil em Criciúma, hoje na segunda geração da família Minotto
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-6">
                <div>
                  <p className="font-heading text-2xl font-bold text-primary">
                    <CountUp end={siteConfig.team.total} />
                  </p>
                  <p className="text-xs text-muted-foreground">profissionais na equipe</p>
                </div>
                <div>
                  <p className="font-heading text-2xl font-bold text-primary">
                    <CountUp end={4} />
                  </p>
                  <p className="text-xs text-muted-foreground">núcleos especializados</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats bar: repeats the numbers already shown in the hero card above,
          so on mobile it only adds scroll length without new information. */}
      <section className="hidden border-y border-border bg-primary sm:block">
        <div className="container-page grid grid-cols-2 gap-8 py-12 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 80} className="text-center lg:text-left">
              <p className="font-heading text-3xl font-bold text-white sm:text-4xl">
                <CountUp end={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-sm text-white/60">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="bg-background py-14 sm:py-20 lg:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="O que fazemos"
              title="4 núcleos especializados, sob um só teto"
              description="Contábil, Fiscal, Trabalhista e Societária — cada núcleo com equipe e e-mail dedicados para atender sua empresa."
            />
          </Reveal>

          <div className="snap-rail -mx-6 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 sm:mx-0 sm:grid sm:snap-none sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => (
              <Reveal
                key={service.slug}
                delay={(i % 4) * 100}
                className="w-[78%] shrink-0 snap-center sm:w-auto sm:shrink"
              >
                <Link
                  href={`/servicos#${service.slug}`}
                  className="group flex h-full cursor-pointer flex-col rounded-xl border border-border bg-white p-7 shadow-sm transition-all duration-200 ease-out-soft hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent-soft text-accent transition-colors duration-200 group-hover:bg-accent group-hover:text-white">
                    <service.icon size={24} />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-semibold text-primary">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {service.summary}
                  </p>
                  <span className="link-underline mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary">
                    Saiba mais <ArrowRight size={15} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Por que a Minotto"
              title="Mais do que um contador: um parceiro estratégico"
              align="left"
              description="Combinamos rigor técnico com proximidade real — porque contabilidade boa é aquela que você entende e confia."
              className="mx-0"
            />
            <div className="mt-8">
              <Button href="/sobre" variant="secondary">
                Conheça nossa história
              </Button>
            </div>
          </Reveal>

          <div className="snap-rail -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0">
            {differentiators.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 100}
                className="w-[78%] shrink-0 snap-center sm:w-auto sm:shrink"
              >
                <InfoCard
                  icon={item.icon}
                  index={String(i + 1).padStart(2, "0")}
                  title={item.title}
                  description={item.description}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tools teaser */}
      <section className="bg-primary py-14 sm:py-20 lg:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Ferramentas gratuitas"
              title="Simule impostos e organize prazos em segundos"
              light
              description="Criamos ferramentas gratuitas para ajudar você a entender melhor a carga tributária e as obrigações fiscais da sua empresa."
            />
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            <Reveal delay={100}>
              <Link
                href="/ferramentas/simples-nacional"
                className="group flex h-full cursor-pointer flex-col rounded-xl border border-white/10 bg-white/5 p-8 transition-all duration-200 ease-out-soft hover:-translate-y-1 hover:bg-white/10"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent text-white">
                  <Calculator size={24} />
                </span>
                <h3 className="mt-5 font-heading text-xl font-semibold text-white">
                  Simulador do Simples Nacional
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/70">
                  Estime a alíquota efetiva e o imposto devido com base no seu faturamento e
                  anexo de enquadramento.
                </p>
                <span className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-accent-light">
                  Simular agora <ArrowRight size={15} />
                </span>
              </Link>
            </Reveal>

            <Reveal delay={200}>
              <Link
                href="/ferramentas/calendario-fiscal"
                className="group flex h-full cursor-pointer flex-col rounded-xl border border-white/10 bg-white/5 p-8 transition-all duration-200 ease-out-soft hover:-translate-y-1 hover:bg-white/10"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent text-white">
                  <CalendarClock size={24} />
                </span>
                <h3 className="mt-5 font-heading text-xl font-semibold text-white">
                  Calendário de obrigações fiscais
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/70">
                  Veja os próximos prazos de DAS, FGTS, INSS e outras obrigações recorrentes.
                </p>
                <span className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-accent-light">
                  Ver prazos <ArrowRight size={15} />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-white py-14 sm:py-20 lg:py-24">
        <div className="container-page">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-10 text-center sm:px-16 sm:py-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
              />
              <h2 className="relative font-heading text-3xl font-semibold text-white text-balance sm:text-4xl">
                Pronto para colocar a contabilidade da sua empresa em ordem?
              </h2>
              <p className="relative mx-auto mt-4 max-w-xl text-white/70">
                Fale com nosso time e receba uma orientação inicial sobre sua situação fiscal e
                tributária.
              </p>
              <div className="relative mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button href="/contato" variant="light" size="lg">
                  Falar com um especialista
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
