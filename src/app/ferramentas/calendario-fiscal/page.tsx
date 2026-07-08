import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { FiscalCalendar } from "@/components/tools/fiscal-calendar";

export const metadata: Metadata = {
  title: "Calendário de Obrigações Fiscais",
  description:
    "Veja os próximos prazos de DAS, FGTS, INSS, DCTFWeb e outras obrigações fiscais e trabalhistas recorrentes.",
};

export default function CalendarioFiscalPage() {
  return (
    <section className="bg-white py-12 sm:py-24">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Ferramenta gratuita"
            title="Calendário de obrigações fiscais"
            description="Acompanhe os próximos prazos recorrentes de obrigações fiscais e trabalhistas para não perder nenhum vencimento."
          />
        </Reveal>

        <Reveal delay={120} className="mx-auto mt-14 max-w-3xl">
          <FiscalCalendar />
        </Reveal>
      </div>
    </section>
  );
}
