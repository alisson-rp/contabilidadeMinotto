import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, HeartHandshake, Scale, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { CountUp } from "@/components/count-up";
import { InfoCard } from "@/components/info-card";
import { siteConfig, yearsInBusiness } from "@/lib/site-config";

const years = yearsInBusiness();

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a história da Contabilidade Minotto: mais de três décadas de tradição em Criciúma/SC, hoje conduzida pela segunda geração da família Minotto.",
};

const values = [
  {
    icon: Scale,
    title: "Dedicação",
    description: "Cada empresa recebe atenção próxima, não um atendimento genérico.",
  },
  {
    icon: ShieldCheck,
    title: "Responsabilidade",
    description: "Respeitamos rigorosamente as normas profissionais e éticas da contabilidade.",
  },
  {
    icon: HeartHandshake,
    title: "Competência",
    description: "Equipe especializada em cada um dos 4 núcleos de atendimento.",
  },
];

const team = [
  { initials: "VM", name: "Valter José Minotto", role: "Fundador e Contador" },
  { initials: "LM", name: "Lucas Scaini Minotto", role: "Contador" },
  { initials: "LM", name: "Luine Scaini Minotto", role: "Coordenadora Setor Fiscal" },
  { initials: "LM", name: "Luciana Scaini Minotto", role: "Administrativo" },
  { initials: "CR", name: "Cristina Colonetti Rosso", role: "Analista Setor Fiscal" },
  { initials: "LS", name: "Luana Sartor", role: "Coordenadora Setor Contabil" },
  { initials: "JZ", name: "Julia Zomer", role: "Auxiliar Setor Fiscal" },
  { initials: "FM", name: "Felipe Matias Teodoro", role: "Coordenador Recursos Humanos" },
  { initials: "AS", name: "Amabilly da Silva", role: "Auxiliar Recursos Humanos" },
  { initials: "CS", name: "Carlos Heitor Carvalho da Silva", role: "Auxiliar Setor Contabil" },
  { initials: "VD", name: "Vitória da Rosa Domingos", role: "Auxiliar Setor Fiscal" },
  { initials: "YD", name: "Yasmin Darós", role: "Recepção" },
];

const milestones = [
  {
    year: String(siteConfig.foundedYear),
    text: "Valter José Minotto, que começou a trabalhar aos 15 anos e se formou pela Escola Técnica do Comércio, funda a Contabilidade Minotto em 1º de março, após 11 anos como funcionário na área.",
  },
  {
    year: "2000",
    text: "Cristina Colonetti Rosso se forma e passa a integrar a equipe, reforçando o núcleo fiscal.",
  },
  {
    year: "2008",
    text: "Lucas Scaini Minotto, filho do fundador, se forma em Ciências Contábeis e ingressa no escritório.",
  },
  {
    year: "2016",
    text: "Luine Scaini Minotto, filha do fundador, se forma e assume a coordenação do núcleo fiscal.",
  },
  {
    year: "Hoje",
    text: `Já são ${years} anos de tradição, com 14 colaboradores distribuídos em 4 núcleos especializados.`,
  },
];

export default function SobrePage() {
  return (
    <>
      <section className="bg-white pb-12 pt-10 sm:pb-20 sm:pt-24">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Nossa história
            </span>
            <h1 className="font-heading text-3xl font-semibold tracking-tight text-primary text-balance sm:text-4xl">
              Uma tradição de família a serviço da sua empresa
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Valter José Minotto começou a trabalhar aos 15 anos e, após se formar pela Escola
              Técnica do Comércio e passar 11 anos como funcionário na área contábil, fundou a
              Contabilidade Minotto em 1º de março de {siteConfig.foundedYear}. Hoje, {years} anos
              depois, o escritório é uma referência em Criciúma e região, contando com uma equipe
              de 14 profissionais e a atuação direta de seus filhos, Lucas e Luine Scaini
              Minotto, ambos contadores.
            </p>
            <div className="mt-8">
              <Button href="/contato" size="lg">
                Fale com nosso time
                <ArrowRight size={18} />
              </Button>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="space-y-6">
              <div className="group overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src="/images/familiar.jpeg"
                  alt="Valter José Minotto e a segunda geração da família Minotto"
                  width={1536}
                  height={1024}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="h-64 w-full object-cover object-top transition-transform duration-700 ease-out-soft group-hover:scale-105 sm:h-80"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-border bg-background p-6 text-center">
                  <p className="font-heading text-3xl font-bold text-primary">
                    <CountUp end={years} suffix="+" />
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">anos de tradição</p>
                </div>
                <div className="rounded-2xl border border-border bg-background p-6 text-center">
                  <p className="font-heading text-3xl font-bold text-primary">
                    <CountUp end={siteConfig.team.total} />
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">profissionais na equipe</p>
                </div>
                <div className="rounded-2xl border border-border bg-background p-6 text-center">
                  <p className="font-heading text-3xl font-bold text-primary">
                    <CountUp end={4} />
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">núcleos especializados</p>
                </div>
                <div className="rounded-2xl border border-border bg-background p-6 text-center">
                  <p className="font-heading text-3xl font-bold text-primary">
                    <CountUp end={3} />
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">gerações da família</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Legacy */}
      <section className="bg-white py-12 sm:py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="scale">
            <div className="group overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/troca-documentos.png"
                alt="Passagem de conhecimento entre gerações na Contabilidade Minotto"
                width={1535}
                height={1024}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="h-64 w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105 sm:h-80"
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Legado
            </span>
            <p className="mt-4 font-heading text-2xl font-semibold text-primary text-balance sm:text-3xl">
              Conhecimento e confiança passados de geração em geração
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Do fundador Valter José Minotto aos seus filhos Lucas e Luine Scaini Minotto, cada
              etapa da nossa história foi conduzida com o mesmo cuidado: entender o negócio do
              cliente antes de qualquer número.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-background py-14 sm:py-20 lg:py-28">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-white p-8 transition-shadow duration-300 ease-out-soft hover:shadow-lg sm:p-10">
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-0 bg-accent transition-all duration-500 ease-out-soft group-hover:w-1"
              />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Missão
              </span>
              <p className="mt-4 text-lg leading-relaxed text-primary/90">
                Exercer a contabilidade com dedicação, responsabilidade e competência,
                respeitando as normas profissionais e éticas.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-white p-8 transition-shadow duration-300 ease-out-soft hover:shadow-lg sm:p-10">
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-0 bg-accent transition-all duration-500 ease-out-soft group-hover:w-1"
              />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Visão
              </span>
              <p className="mt-4 text-lg leading-relaxed text-primary/90">
                Que o nosso trabalho seja instrumento de controle e orientação útil e eficaz
                para o desenvolvimento da sociedade e o progresso da região sul do país.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="Nossos valores" title="O que guia cada atendimento" />
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 100}>
                <InfoCard
                  icon={value.icon}
                  index={String(i + 1).padStart(2, "0")}
                  title={value.title}
                  description={value.description}
                  className="bg-background"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-background py-14 sm:py-20 lg:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="Trajetória" title={`${years} anos de evolução constante`} />
          </Reveal>

          <div className="mx-auto mt-14 max-w-3xl">
            {milestones.map((m, i) => (
              <Reveal key={m.year} delay={i * 100}>
                <div className="timeline-item flex gap-6 border-l-2 border-border pb-10 pl-8 last:pb-0">
                  <div className="relative">
                    <span className="timeline-dot absolute -left-[41px] top-0 flex h-5 w-5 items-center justify-center rounded-full bg-accent ring-4 ring-background" />
                  </div>
                  <div className="-mt-1">
                    <p className="font-heading text-lg font-bold text-accent">{m.year}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Nosso time"
              title="Especialistas por trás dos seus números"
              description={`Uma equipe de ${siteConfig.team.total} profissionais distribuídos em nossos 4 núcleos de atendimento.`}
            />
          </Reveal>

          <Reveal delay={50} variant="scale">
            <div className="group mt-10 overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/equipe.jpeg"
                alt="Equipe da Contabilidade Minotto"
                width={1536}
                height={1024}
                sizes="(min-width: 1024px) 1152px, 100vw"
                className="h-64 w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105 sm:h-80"
              />
            </div>
          </Reveal>

          <div className="snap-rail -mx-6 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 sm:mx-0 sm:grid sm:snap-none sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <Reveal
                key={member.name}
                delay={(i % 4) * 100}
                className="w-[60%] shrink-0 snap-center sm:w-auto sm:shrink"
              >
                <div className="group h-full rounded-xl border border-border bg-background p-7 text-center transition-colors duration-300 ease-out-soft hover:border-accent/40">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary font-heading text-lg font-bold text-white ring-4 ring-transparent transition-all duration-300 ease-out-soft group-hover:scale-105 group-hover:ring-accent-soft">
                    {member.initials}
                  </span>
                  <h3 className="mt-4 font-heading text-base font-semibold text-primary transition-colors duration-300 ease-out-soft group-hover:text-accent">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {member.role}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-14 sm:py-20 lg:py-24">
        <div className="container-page">
          <Reveal>
            <div className="rounded-2xl bg-primary px-6 py-10 text-center sm:px-16 sm:py-14">
              <h2 className="font-heading text-2xl font-semibold text-white text-balance sm:text-3xl">
                Quer fazer parte dessa história?
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-white/70">
                Marque uma conversa sem compromisso com nosso time e descubra como podemos ajudar.
              </p>
              <div className="mt-7 flex justify-center">
                <Button href="/contato" variant="light" size="lg">
                  Agendar conversa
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
