import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SimplesNacionalCalculator } from "@/components/tools/simples-nacional-calculator";

export const metadata: Metadata = {
  title: "Simulador do Simples Nacional",
  description:
    "Simule gratuitamente a alíquota efetiva e o valor estimado de imposto do Simples Nacional com base no faturamento e anexo da sua empresa.",
};

export default function SimplesNacionalPage() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Ferramenta gratuita"
            title="Simulador do Simples Nacional"
            description="Estime a alíquota efetiva e o imposto devido com base no faturamento e no anexo de enquadramento da sua empresa."
          />
        </Reveal>

        <Reveal delay={120} className="mx-auto mt-14 max-w-4xl rounded-2xl border border-border bg-background p-6 sm:p-10">
          <SimplesNacionalCalculator />
        </Reveal>
      </div>
    </section>
  );
}
