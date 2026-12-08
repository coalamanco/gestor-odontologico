import { clinicFetch } from "@/lib/clinicFetch";

export async function sendWhatsAppMessage(phone: string, message: string) {
  const response = await clinicFetch("/api/whatsapp/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone, message }),
  });
  if (!response.ok) throw new Error("Erro ao enviar WhatsApp.");
}
