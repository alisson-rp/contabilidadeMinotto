import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  company?: string;
  subject: string;
  message: string;
}

function isValidPayload(data: unknown): data is ContactPayload {
  if (!data || typeof data !== "object") return false;
  const d = data as Record<string, unknown>;
  return (
    typeof d.name === "string" &&
    d.name.trim().length > 1 &&
    typeof d.email === "string" &&
    /\S+@\S+\.\S+/.test(d.email) &&
    typeof d.phone === "string" &&
    d.phone.trim().length > 7 &&
    typeof d.subject === "string" &&
    d.subject.trim().length > 0 &&
    typeof d.message === "string" &&
    d.message.trim().length > 9
  );
}

export async function POST(request: Request) {
  const data = await request.json().catch(() => null);

  if (!isValidPayload(data)) {
    return NextResponse.json(
      { ok: false, error: "Dados inválidos. Verifique os campos e tente novamente." },
      { status: 400 },
    );
  }

  try {
    await sql`
      INSERT INTO leads (name, email, phone, company, subject, message)
      VALUES (${data.name}, ${data.email}, ${data.phone}, ${data.company ?? null}, ${data.subject}, ${data.message})
    `;
  } catch (error) {
    console.error("[contato] Falha ao salvar lead no banco:", error);
    return NextResponse.json(
      { ok: false, error: "Não foi possível salvar seu contato agora. Tente novamente em instantes." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
