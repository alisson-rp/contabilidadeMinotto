"use client";

import { useMemo, useState } from "react";
import { Info } from "lucide-react";
import { annexes, simulate } from "@/lib/simples-nacional-data";
import { cn } from "@/lib/utils";

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 2,
});

const percentFormatter = new Intl.NumberFormat("pt-BR", {
  style: "percent",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function parseCurrencyInput(raw: string): number {
  const digitsOnly = raw.replace(/\D/g, "");
  if (!digitsOnly) return 0;
  return Number(digitsOnly) / 100;
}

function formatFromDigits(raw: string): string {
  const value = parseCurrencyInput(raw);
  return currencyFormatter.format(value);
}

export function SimplesNacionalCalculator() {
  const [annexId, setAnnexId] = useState("I");
  const [revenueInput, setRevenueInput] = useState("R$ 0,00");

  const annex = annexes.find((a) => a.id === annexId) ?? annexes[0];
  const monthlyRevenue = parseCurrencyInput(revenueInput);

  const result = useMemo(() => {
    if (monthlyRevenue <= 0) return null;
    return simulate(annex, monthlyRevenue);
  }, [annex, monthlyRevenue]);

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      <div>
        <label className="mb-2 block text-sm font-medium text-primary">
          Qual o ramo de atividade da empresa?
        </label>
        <div className="grid gap-3">
          {annexes.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setAnnexId(a.id)}
              className={cn(
                "cursor-pointer rounded-lg border p-4 text-left transition-all duration-200 ease-out-soft",
                annexId === a.id
                  ? "border-primary bg-muted ring-1 ring-primary"
                  : "border-border hover:border-primary/40",
              )}
              aria-pressed={annexId === a.id}
            >
              <p className="text-sm font-semibold text-primary">{a.label}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{a.description}</p>
            </button>
          ))}
        </div>

        <div className="mt-7">
          <label htmlFor="revenue" className="mb-2 block text-sm font-medium text-primary">
            Faturamento médio mensal
          </label>
          <input
            id="revenue"
            inputMode="numeric"
            value={revenueInput}
            onChange={(e) => setRevenueInput(formatFromDigits(e.target.value))}
            onFocus={(e) => e.currentTarget.select()}
            className="w-full rounded-lg border border-border bg-white px-4 py-3 text-lg font-semibold text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <p className="mt-2 text-xs text-muted-foreground">
            Usamos o valor informado × 12 para estimar sua Receita Bruta dos últimos 12 meses
            (RBT12).
          </p>
        </div>
      </div>

      <div>
        {result ? (
          <div className="rounded-2xl border border-border bg-primary p-8 text-white">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
              Resultado estimado
            </p>
            <p className="mt-3 font-heading text-4xl font-bold">
              {percentFormatter.format(result.effectiveRate)}
            </p>
            <p className="mt-1 text-sm text-white/70">alíquota efetiva mensal</p>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="text-xl font-bold">{currencyFormatter.format(result.monthlyTax)}</p>
                <p className="mt-0.5 text-xs text-white/60">imposto estimado / mês</p>
              </div>
              <div>
                <p className="text-xl font-bold">{currencyFormatter.format(result.annualTax)}</p>
                <p className="mt-0.5 text-xs text-white/60">imposto estimado / ano</p>
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-6 text-sm text-white/70">
              <p>
                RBT12 estimado: <strong className="text-white">{currencyFormatter.format(result.rbt12)}</strong>
              </p>
              <p className="mt-1">
                Alíquota nominal da faixa: <strong className="text-white">{percentFormatter.format(result.bracket.rate)}</strong>
                {" · "}Dedução: <strong className="text-white">{currencyFormatter.format(result.bracket.deduction)}</strong>
              </p>
            </div>
          </div>
        ) : (
          <div className="flex h-full min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-border p-8 text-center">
            <p className="text-sm text-muted-foreground">
              Informe o faturamento mensal para ver a estimativa de imposto.
            </p>
          </div>
        )}

        <div className="mt-5 flex items-start gap-3 rounded-lg bg-accent-soft p-4 text-xs leading-relaxed text-primary/80">
          <Info size={16} className="mt-0.5 shrink-0 text-accent" />
          <p>
            Simulação estimativa com base na tabela vigente do Simples Nacional. Não considera
            Fator R, sublimites estaduais ou particularidades do seu CNAE. Para um cálculo
            preciso,{" "}
            <a href="/contato" className="cursor-pointer font-semibold underline underline-offset-2">
              fale com nosso time
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
