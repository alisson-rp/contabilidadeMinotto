import type { MetadataRoute } from "next";

const baseUrl = "https://contabilidademinotto.com.br";

const routes = [
  "",
  "/servicos",
  "/sobre",
  "/contato",
  "/ferramentas",
  "/ferramentas/simples-nacional",
  "/ferramentas/calendario-fiscal",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
