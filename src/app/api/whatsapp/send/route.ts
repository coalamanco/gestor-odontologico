import { authorizeClinicRequest } from "@/lib/clinicRequestAuth";
import { NextResponse } from "next/server";

function normalizeBrazilPhone(phone: string) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("55")) return digits;
  return `55${digits}`;
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    message: "Rota /api/whatsapp/send está ativa.",
  });
}

export async function POST(request: Request) {
  if (!(await authorizeClinicRequest(request))) return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  console.log("🔥 ROTA WHATSAPP CHAMADA");

  try {
    const { phone, message } = await request.json();

    const instanceId = process.env.ZAPI_INSTANCE_ID || "";
    const token = process.env.ZAPI_TOKEN || "";
    const clientToken = process.env.ZAPI_CLIENT_TOKEN || "";


    if (!phone || !message) {
      return NextResponse.json(
        { error: "Telefone e mensagem são obrigatórios." },
        { status: 400 }
      );
    }

    if (!instanceId || !token) {
      return NextResponse.json(
        {
          error: "Z-API não configurada.",
          hasInstanceId: Boolean(instanceId),
          hasToken: Boolean(token),
        },
        { status: 500 }
      );
    }

    const normalizedPhone = normalizeBrazilPhone(phone);

    const response = await fetch(
      `https://api.z-api.io/instances/${instanceId}/token/${token}/send-text`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(clientToken ? { "Client-Token": clientToken } : {}),
        },
        body: JSON.stringify({
          phone: normalizedPhone,
          message,
        }),
      }
    );

    const text = await response.text();

    let result: any = null;

    try {
      result = text ? JSON.parse(text) : null;
    } catch {
      result = text;
    }

    console.log("Z-API status:", response.status);

    if (!response.ok) {
      return NextResponse.json(
        {
          error: "Erro ao enviar WhatsApp pela Z-API.",
          status: response.status,
        },
        { status: response.status }
      );
    }

    return NextResponse.json({
      ok: true,
      phone: normalizedPhone,
      result,
    });
  } catch (error: any) {
    console.error("Falha no envio de WhatsApp");

    return NextResponse.json(
      { error: "Erro ao enviar WhatsApp." },
      { status: 500 }
    );
  }
}