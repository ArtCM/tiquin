"use server";

import nodemailer from "nodemailer";
import { z } from "zod";

import { contactSchema, segments, type ContactInput } from "@/lib/schemas/contact";

export type ContactResult =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Record<string, string[] | undefined> };

// Variáveis definidas em .env.local (local) e no painel da hospedagem (produção)
const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function submitContact(input: ContactInput): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Verifique os campos do formulário.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO) {
    console.error("[contato] variáveis SMTP_* / CONTACT_TO não configuradas");
    return { ok: false, error: "Não foi possível enviar agora. Fale com a gente pelo WhatsApp." };
  }

  const { name, email, phone, segment, message } = parsed.data;
  const segmentLabel = segments.find((s) => s.value === segment)?.label ?? segment;

  const rows: [string, string][] = [
    ["Nome", name],
    ["E-mail", email],
    ["Telefone", phone],
    ["Segmento", segmentLabel],
    ["Mensagem", message || "—"],
  ];

  const port = Number(SMTP_PORT ?? 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: `"Site Tiquin Market" <${SMTP_USER}>`,
      to: CONTACT_TO,
      // "Responder" no e-mail vai direto para quem preencheu o formulário
      replyTo: { name, address: email },
      subject: `Novo contato pelo site — ${name} (${segmentLabel})`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<h2 style="font-family:sans-serif">Novo contato pelo site</h2>
<table style="font-family:sans-serif;font-size:15px;border-collapse:collapse">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="padding:6px 16px 6px 0;font-weight:bold;vertical-align:top">${k}</td><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`
  )
  .join("\n")}
</table>`,
    });
  } catch (err) {
    console.error("[contato] falha ao enviar e-mail", err);
    return { ok: false, error: "Não foi possível enviar agora. Tente novamente ou fale pelo WhatsApp." };
  }

  return { ok: true };
}
