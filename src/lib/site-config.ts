export const siteConfig = {
  name: "Contabilidade Minotto",
  shortName: "Minotto",
  foundedYear: 1988,
  tagline: "Dedicação, responsabilidade e competência a serviço da sua empresa",
  description:
    "Escritório de contabilidade em Criciúma/SC com mais de três décadas de tradição, atendendo pequenas, médias e grandes empresas nas áreas contábil, fiscal, trabalhista e societária.",
  phone: "(48) 3437-2466",
  phoneHref: "tel:+554834372466",
  whatsapp: "5548996613335",
  whatsappMessage: "Olá! Gostaria de falar com a Contabilidade Minotto.",
  email: "lucas@contabilidademinotto.com.br",
  address: {
    street: "Rua João Pessoa, nº 55 — 2º andar",
    district: "Centro",
    city: "Criciúma",
    state: "SC",
    zip: "88801-530",
  },
  hours: "Segunda a sexta, 8h às 18h",
  social: {
    facebook: "https://www.facebook.com/Contabilidade-Minotto-303876103043320",
    instagram: "https://www.instagram.com/contabilidademinotto?igsh=YmwzZzY0YXh6aXN6",
  },
  team: {
    total: 14,
  },
  directContacts: [
    { name: "Valter José Minotto", role: "Fundador e Contador", phone: "(48) 99661-3330" },
    { name: "Lucas Scaini Minotto", role: "Contador", phone: "(48) 99661-3336" },
    { name: "Luine Scaini Minotto", role: "Contadora", phone: "(48) 99919-0990" },
  ],
  nav: [
    { label: "Início", href: "/" },
    { label: "Serviços", href: "/servicos" },
    { label: "Sobre", href: "/sobre" },
    { label: "Ferramentas", href: "/ferramentas" },
    { label: "Contato", href: "/contato" },
  ],
} as const;

export const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
  siteConfig.whatsappMessage,
)}`;

export function yearsInBusiness(referenceDate: Date = new Date()): number {
  return referenceDate.getFullYear() - siteConfig.foundedYear;
}
