export interface RecurringObligation {
  id: string;
  title: string;
  description: string;
  frequency: "monthly" | "annual";
  day: number;
  month?: number; // 1-12, only for annual
}

export const obligations: RecurringObligation[] = [
  {
    id: "fgts",
    title: "FGTS",
    description: "Depósito do Fundo de Garantia do Tempo de Serviço dos funcionários.",
    frequency: "monthly",
    day: 7,
  },
  {
    id: "das",
    title: "DAS — Simples Nacional",
    description: "Guia unificada de tributos para empresas optantes pelo Simples Nacional.",
    frequency: "monthly",
    day: 20,
  },
  {
    id: "inss",
    title: "GPS — INSS",
    description: "Guia da Previdência Social para empresas do Lucro Presumido/Real.",
    frequency: "monthly",
    day: 20,
  },
  {
    id: "dctfweb",
    title: "DCTFWeb",
    description: "Declaração de débitos tributários federais previdenciários e outras entidades.",
    frequency: "monthly",
    day: 15,
  },
  {
    id: "esocial",
    title: "eSocial — eventos periódicos",
    description: "Envio da folha de pagamento e eventos periódicos ao eSocial.",
    frequency: "monthly",
    day: 15,
  },
  {
    id: "icms-iss",
    title: "ICMS / ISS",
    description: "Prazo varia por estado/município — confirme a data com nosso time.",
    frequency: "monthly",
    day: 10,
  },
  {
    id: "defis",
    title: "DEFIS",
    description: "Declaração de Informações Socioeconômicas e Fiscais anual do Simples Nacional.",
    frequency: "annual",
    day: 31,
    month: 3,
  },
  {
    id: "irpf",
    title: "Imposto de Renda Pessoa Física",
    description: "Declaração anual de ajuste do IRPF para sócios e responsáveis legais.",
    frequency: "annual",
    day: 30,
    month: 4,
  },
  {
    id: "rais",
    title: "RAIS / eSocial anual",
    description: "Informações anuais consolidadas de vínculos empregatícios.",
    frequency: "annual",
    day: 28,
    month: 2,
  },
];

export function nextOccurrence(obligation: RecurringObligation, from: Date): Date {
  const year = from.getFullYear();

  if (obligation.frequency === "monthly") {
    let candidate = new Date(year, from.getMonth(), obligation.day);
    if (candidate < stripTime(from)) {
      candidate = new Date(year, from.getMonth() + 1, obligation.day);
    }
    return candidate;
  }

  const month = (obligation.month ?? 1) - 1;
  let candidate = new Date(year, month, obligation.day);
  if (candidate < stripTime(from)) {
    candidate = new Date(year + 1, month, obligation.day);
  }
  return candidate;
}

function stripTime(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function daysUntil(target: Date, from: Date): number {
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.ceil((stripTime(target).getTime() - stripTime(from).getTime()) / msPerDay);
}
