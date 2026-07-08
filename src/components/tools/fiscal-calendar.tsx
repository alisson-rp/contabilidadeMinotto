"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarClock, Repeat, CalendarDays } from "lucide-react";
import { obligations, nextOccurrence, daysUntil } from "@/lib/fiscal-calendar-data";
import { cn } from "@/lib/utils";

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

type Filter = "all" | "monthly" | "annual";

export function FiscalCalendar() {
  const [today, setToday] = useState<Date | null>(null);
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    setToday(new Date());
  }, []);

  const items = useMemo(() => {
    if (!today) return [];
    return obligations
      .map((obligation) => {
        const date = nextOccurrence(obligation, today);
        return { obligation, date, days: daysUntil(date, today) };
      })
      .filter((item) => filter === "all" || item.obligation.frequency === filter)
      .sort((a, b) => a.date.getTime() - b.date.getTime());
  }, [today, filter]);

  if (!today) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-20 animate-pulse rounded-xl bg-muted" />
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-3">
        {(
          [
            { key: "all", label: "Todas" },
            { key: "monthly", label: "Mensais" },
            { key: "annual", label: "Anuais" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={cn(
              "cursor-pointer rounded-full border px-5 py-2 text-sm font-medium transition-colors duration-200",
              filter === tab.key
                ? "border-primary bg-primary text-white"
                : "border-border text-primary/70 hover:border-primary/40",
            )}
            aria-pressed={filter === tab.key}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <ul className="space-y-4">
        {items.map(({ obligation, date, days }) => (
          <li
            key={obligation.id}
            className="flex flex-col gap-4 rounded-xl border border-border bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                {obligation.frequency === "monthly" ? (
                  <Repeat size={20} />
                ) : (
                  <CalendarDays size={20} />
                )}
              </span>
              <div>
                <p className="font-heading text-base font-semibold text-primary">
                  {obligation.title}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{obligation.description}</p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-4 pl-[60px] sm:pl-0 sm:text-right">
              <div>
                <p className="flex items-center gap-1.5 text-sm font-semibold text-primary sm:justify-end">
                  <CalendarClock size={15} className="text-accent" />
                  {dateFormatter.format(date)}
                </p>
                <p
                  className={cn(
                    "mt-1 text-xs font-medium",
                    days <= 5 ? "text-destructive" : "text-muted-foreground",
                  )}
                >
                  {days === 0 ? "É hoje" : days === 1 ? "Amanhã" : `Em ${days} dias`}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
