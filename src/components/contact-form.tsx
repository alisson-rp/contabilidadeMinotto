"use client";

import { useState, type FormEvent } from "react";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
  consent: boolean;
}

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  subject: "Contabilidade mensal",
  message: "",
  consent: false,
};

type Status = "idle" | "submitting" | "success" | "error";

const subjects = [
  "Abertura de empresa",
  "Contabilidade mensal",
  "Departamento fiscal",
  "Folha de pagamento",
  "Consultoria tributária",
  "Outro assunto",
];

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  function validate(values: FormState) {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (values.name.trim().length < 2) next.name = "Informe seu nome completo.";
    if (!/\S+@\S+\.\S+/.test(values.email)) next.email = "Informe um e-mail válido.";
    if (values.phone.replace(/\D/g, "").length < 10) next.phone = "Informe um telefone com DDD.";
    if (values.message.trim().length < 10) next.message = "Conte um pouco mais (mín. 10 caracteres).";
    if (!values.consent) next.consent = "É necessário aceitar para prosseguir.";
    return next;
  }

  function handleChange<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstErrorField = Object.keys(validationErrors)[0];
      document
        .querySelector<HTMLElement>(`[name="${firstErrorField}"]`)
        ?.focus({ preventScroll: false });
      return;
    }

    setStatus("submitting");
    setServerError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "Não foi possível enviar sua mensagem.");
      }

      setStatus("success");
      setForm(initialState);
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Erro inesperado. Tente novamente.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-center justify-center rounded-2xl border border-border bg-white p-10 text-center"
      >
        <CheckCircle2 size={48} className="text-success" />
        <h3 className="mt-5 font-heading text-xl font-semibold text-primary">
          Mensagem enviada com sucesso!
        </h3>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Obrigado pelo contato. Nosso time responde em até 24h úteis.
        </p>
        <Button className="mt-6" variant="secondary" onClick={() => setStatus("idle")}>
          Enviar nova mensagem
        </Button>
      </div>
    );
  }

  const inputClass = (hasError?: string) =>
    cn(
      "w-full rounded-lg border bg-white px-4 py-3 text-base text-primary transition-colors duration-200 placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/20",
      hasError ? "border-destructive" : "border-border focus:border-primary",
    );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-primary">
            Nome completo <span aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className={inputClass(errors.name)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="mt-1.5 text-xs text-destructive" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-primary">
            Telefone / WhatsApp <span aria-hidden="true">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(11) 90000-0000"
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            className={inputClass(errors.phone)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1.5 text-xs text-destructive" role="alert">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-primary">
            E-mail <span aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className={inputClass(errors.email)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-destructive" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-primary">
            Empresa <span className="text-muted-foreground">(opcional)</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={form.company}
            onChange={(e) => handleChange("company", e.target.value)}
            className={inputClass()}
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-primary">
          Assunto
        </label>
        <select
          id="subject"
          name="subject"
          value={form.subject}
          onChange={(e) => handleChange("subject", e.target.value)}
          className={cn(inputClass(), "cursor-pointer")}
        >
          {subjects.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-primary">
          Mensagem <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={form.message}
          onChange={(e) => handleChange("message", e.target.value)}
          className={inputClass(errors.message)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : "message-helper"}
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-xs text-destructive" role="alert">
            {errors.message}
          </p>
        ) : (
          <p id="message-helper" className="mt-1.5 text-xs text-muted-foreground">
            Conte um pouco sobre sua empresa e o que você precisa.
          </p>
        )}
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-muted-foreground">
          <input
            type="checkbox"
            name="consent"
            checked={form.consent}
            onChange={(e) => handleChange("consent", e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-border text-primary focus:ring-2 focus:ring-primary/30"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "consent-error" : undefined}
          />
          Autorizo o contato pela Contabilidade Minotto de acordo com a Lei Geral de Proteção de
          Dados (LGPD).
        </label>
        {errors.consent && (
          <p id="consent-error" className="mt-1.5 text-xs text-destructive" role="alert">
            {errors.consent}
          </p>
        )}
      </div>

      {status === "error" && serverError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          {serverError}
        </div>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={status === "submitting"}>
        {status === "submitting" ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Enviando...
          </>
        ) : (
          "Enviar mensagem"
        )}
      </Button>
    </form>
  );
}
