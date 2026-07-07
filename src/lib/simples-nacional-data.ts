export interface Bracket {
  min: number;
  max: number;
  rate: number;
  deduction: number;
}

export interface Annex {
  id: string;
  label: string;
  description: string;
  brackets: Bracket[];
}

export const annexes: Annex[] = [
  {
    id: "I",
    label: "Anexo I — Comércio",
    description: "Revenda de mercadorias em geral (varejo e atacado).",
    brackets: [
      { min: 0, max: 180000, rate: 0.04, deduction: 0 },
      { min: 180000, max: 360000, rate: 0.073, deduction: 5940 },
      { min: 360000, max: 720000, rate: 0.095, deduction: 13860 },
      { min: 720000, max: 1800000, rate: 0.107, deduction: 22500 },
      { min: 1800000, max: 3600000, rate: 0.143, deduction: 87300 },
      { min: 3600000, max: 4800000, rate: 0.19, deduction: 378000 },
    ],
  },
  {
    id: "II",
    label: "Anexo II — Indústria",
    description: "Fabricação e industrialização de produtos.",
    brackets: [
      { min: 0, max: 180000, rate: 0.045, deduction: 0 },
      { min: 180000, max: 360000, rate: 0.078, deduction: 5940 },
      { min: 360000, max: 720000, rate: 0.1, deduction: 13860 },
      { min: 720000, max: 1800000, rate: 0.112, deduction: 22500 },
      { min: 1800000, max: 3600000, rate: 0.147, deduction: 85500 },
      { min: 3600000, max: 4800000, rate: 0.3, deduction: 720000 },
    ],
  },
  {
    id: "III",
    label: "Anexo III — Serviços",
    description: "Serviços em geral com Fator R ≥ 28% (ex.: clínicas, agências, locação).",
    brackets: [
      { min: 0, max: 180000, rate: 0.06, deduction: 0 },
      { min: 180000, max: 360000, rate: 0.112, deduction: 9360 },
      { min: 360000, max: 720000, rate: 0.135, deduction: 17640 },
      { min: 720000, max: 1800000, rate: 0.16, deduction: 35640 },
      { min: 1800000, max: 3600000, rate: 0.21, deduction: 125640 },
      { min: 3600000, max: 4800000, rate: 0.33, deduction: 648000 },
    ],
  },
  {
    id: "IV",
    label: "Anexo IV — Serviços (sem CPP)",
    description: "Construção civil, advocacia, vigilância e limpeza.",
    brackets: [
      { min: 0, max: 180000, rate: 0.045, deduction: 0 },
      { min: 180000, max: 360000, rate: 0.09, deduction: 8100 },
      { min: 360000, max: 720000, rate: 0.102, deduction: 12420 },
      { min: 720000, max: 1800000, rate: 0.14, deduction: 39780 },
      { min: 1800000, max: 3600000, rate: 0.22, deduction: 183780 },
      { min: 3600000, max: 4800000, rate: 0.33, deduction: 828000 },
    ],
  },
  {
    id: "V",
    label: "Anexo V — Serviços (Fator R < 28%)",
    description: "Serviços intelectuais (TI, consultoria, engenharia) com folha baixa.",
    brackets: [
      { min: 0, max: 180000, rate: 0.155, deduction: 0 },
      { min: 180000, max: 360000, rate: 0.18, deduction: 4500 },
      { min: 360000, max: 720000, rate: 0.195, deduction: 9900 },
      { min: 720000, max: 1800000, rate: 0.205, deduction: 17100 },
      { min: 1800000, max: 3600000, rate: 0.23, deduction: 62100 },
      { min: 3600000, max: 4800000, rate: 0.305, deduction: 540000 },
    ],
  },
];

export function getAnnex(id: string) {
  return annexes.find((a) => a.id === id);
}

export function findBracket(annex: Annex, rbt12: number): Bracket {
  const bracket = annex.brackets.find((b) => rbt12 > b.min && rbt12 <= b.max);
  return bracket ?? annex.brackets[annex.brackets.length - 1];
}

export interface SimulationResult {
  rbt12: number;
  bracket: Bracket;
  effectiveRate: number;
  monthlyRevenue: number;
  monthlyTax: number;
  annualTax: number;
}

export function simulate(annex: Annex, monthlyRevenue: number): SimulationResult {
  const rbt12 = monthlyRevenue * 12;
  const bracket = findBracket(annex, rbt12);
  const nominalTax = rbt12 * bracket.rate - bracket.deduction;
  const effectiveRate = rbt12 > 0 ? nominalTax / rbt12 : 0;
  const monthlyTax = monthlyRevenue * effectiveRate;

  return {
    rbt12,
    bracket,
    effectiveRate,
    monthlyRevenue,
    monthlyTax,
    annualTax: monthlyTax * 12,
  };
}
