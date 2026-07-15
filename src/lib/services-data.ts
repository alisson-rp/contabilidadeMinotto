import type { LucideIcon } from "lucide-react";
import { FileSpreadsheet, ShieldCheck, Users, Building2 } from "lucide-react";

export interface TeamMember {
  name: string;
  role: string;
}

export interface Service {
  slug: string;
  icon: LucideIcon;
  title: string;
  summary: string;
  description: string;
  bullets: string[];
  team: TeamMember[];
  email: string;
}

export const services: Service[] = [
  {
    slug: "contabil",
    icon: FileSpreadsheet,
    title: "Contábil",
    summary: "Relatórios contábeis precisos, com uma equipe especializada.",
    description:
      "O núcleo contábil cuida da escrituração e dos relatórios que dão clareza real sobre a saúde financeira da sua empresa, com uma equipe dedicada e experiente.",
    bullets: [
      "Elaboração de balanços",
      "Imposto de renda pessoas físicas e jurídicas",
      "Assessoria e controle de empresas",
      "Gestão de finanças e investimentos",
    ],
    team: [
      { name: "Luana Sartor", role: "Coordenadora do núcleo" },
      { name: "Carlos Heitor Carvalho da Silva", role: "Auxiliar contábil" },
    ],
    email: "contabil.minotto@gmail.com",
  },
  {
    slug: "fiscal",
    icon: ShieldCheck,
    title: "Fiscal",
    summary: "Planejamento tributário e obrigações em dia, sempre no prazo.",
    description:
      "O Departamento Fiscal cuida da apuração de impostos e do planejamento tributário da sua empresa, com atenção constante aos prazos para evitar multas e autuações.",
    bullets: [
      "Departamento fiscal",
      "Certidões negativas",
      "Auxílio em importação e exportação",
      "Planejamento tributário",
    ],
    team: [
      { name: "Luine Scaini Minotto", role: "Coordenadora do núcleo" },
      { name: "Cristina Colonetti Rosso", role: "Analista fiscal" },
    ],
    email: "setorfiscal@contabilidademinotto.com.br",
  },
  {
    slug: "trabalhista",
    icon: Users,
    title: "Trabalhista",
    summary: "Departamento pessoal completo, dentro das regras trabalhistas.",
    description:
      "Cuidamos das rotinas trabalhistas e previdenciárias da sua empresa — do cálculo de encargos à folha de pagamento — para manter sua equipe em conformidade.",
    bullets: [
      "Rotinas trabalhistas (cálculo de encargos)",
      "Folha de pagamento",
      "Departamento pessoal",
      "Obrigações previdenciárias",
    ],
    team: [
      { name: "Felipe Matias Teodoro", role: "Coordenador do núcleo" },
      { name: "Amabilly da Silva", role: "Auxiliar de RH" },
    ],
    email: "Rh@contabilidademinotto.com.br",
  },
  {
    slug: "societaria",
    icon: Building2,
    title: "Societária",
    summary: "Abertura, fechamento e melhores práticas administrativas.",
    description:
      "O núcleo societário orienta sugestões administrativas e as melhores práticas de mercado, cuidando de todo o ciclo de vida legal e societário da sua empresa.",
    bullets: [
      "Abertura e fechamento de empresas",
      "Consultoria e assessoria empresarial",
      "Sugestões administrativas",
      "Melhores práticas de mercado",
    ],
    team: [
      { name: "Valter José Minotto", role: "Coordenador do núcleo" },
      { name: "Lucas Scaini Minotto", role: "Contador" },
    ],
    email: "lucas@contabilidademinotto.com.br",
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
