import { NextResponse } from "next/server";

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

  console.log("[contato] Novo lead recebido:", {
    name: data.name,
    email: data.email,
    phone: data.phone,
    company: data.company,
    subject: data.subject,
  });

  return NextResponse.json({ ok: true });
}
