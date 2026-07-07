import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-white py-20">
      <div className="container-page text-center">
        <p className="font-heading text-7xl font-bold text-accent sm:text-8xl">404</p>
        <h1 className="mt-4 font-heading text-2xl font-semibold text-primary sm:text-3xl">
          Página não encontrada
        </h1>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          O conteúdo que você procura não existe ou foi movido. Volte para a página inicial ou
          fale com nosso time.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="/" size="lg">
            Voltar ao início
            <ArrowRight size={18} />
          </Button>
          <Button href="/contato" variant="secondary" size="lg">
            Falar com um especialista
          </Button>
        </div>
      </div>
    </section>
  );
}
