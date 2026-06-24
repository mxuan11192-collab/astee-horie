import type { QuoteFormPayload } from "./types";

const QUOTE_EMAIL_TO = process.env.QUOTE_EMAIL_TO ?? "ahvn-marketing@astee-horie.vn";

export async function sendQuoteNotifications(
  payload: QuoteFormPayload,
  attachments: { filename: string; content: Buffer }[] = []
): Promise<void> {
  await Promise.allSettled([
    sendQuoteEmail(payload, attachments),
    saveToCrm(payload),
    notifyTelegram(payload),
    notifyZaloOA(payload),
  ]);
}

async function sendQuoteEmail(
  payload: QuoteFormPayload,
  attachments: { filename: string; content: Buffer }[]
): Promise<void> {
  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpHost || !smtpUser || !smtpPass) {
    console.log("[Quote] SMTP not configured — email skipped", { to: QUOTE_EMAIL_TO, payload });
    return;
  }

  const nodemailer = await import("nodemailer");
  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user: smtpUser, pass: smtpPass },
  });

  const lines = formatPayloadLines(payload);
  const from = process.env.SMTP_FROM ?? smtpUser;

  await transporter.sendMail({
    from,
    to: QUOTE_EMAIL_TO,
    replyTo: payload.email,
    subject: `[ASTEE HORIE VN] Yêu cầu báo giá — ${payload.name}`,
    text: lines.join("\n"),
    html: `<pre style="font-family:sans-serif;font-size:14px">${lines.map(escapeHtml).join("\n")}</pre>`,
    attachments: attachments.map((a) => ({
      filename: a.filename,
      content: a.content,
    })),
  });
}

async function saveToCrm(payload: QuoteFormPayload): Promise<void> {
  const url = process.env.CRM_WEBHOOK_URL;
  if (!url) {
    console.log("[Quote] CRM webhook not configured — skipped");
    return;
  }

  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type: "quote_request",
      source: "gold-of-toilet-website",
      ...payload,
      receivedAt: new Date().toISOString(),
    }),
  });
}

async function notifyTelegram(payload: QuoteFormPayload): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.log("[Quote] Telegram not configured — skipped");
    return;
  }

  const text = `📋 *Yêu cầu báo giá mới*\n\n${formatPayloadLines(payload).join("\n")}`;
  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "Markdown",
    }),
  });
}

async function notifyZaloOA(payload: QuoteFormPayload): Promise<void> {
  const url = process.env.ZALO_OA_WEBHOOK_URL;
  if (!url) {
    console.log("[Quote] Zalo OA webhook not configured — skipped");
    return;
  }

  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      event: "quote_request",
      message: formatPayloadLines(payload).join("\n"),
      payload,
    }),
  });
}

function formatPayloadLines(payload: QuoteFormPayload): string[] {
  return [
    `Họ tên: ${payload.name}`,
    `Công ty: ${payload.company || "—"}`,
    `Quốc gia: ${payload.country || "—"}`,
    `Điện thoại: ${payload.phone}`,
    `Email: ${payload.email}`,
    `Loại công trình: ${payload.projectType || "—"}`,
    `Diện tích (m²): ${payload.area || "—"}`,
    `Số lượng: ${payload.quantity || "—"}`,
    `Màu sắc: ${payload.colors || "—"}`,
    `Ngân sách: ${payload.budget || "—"}`,
    `Thời gian triển khai: ${payload.timeline || "—"}`,
    `Nội dung: ${payload.requirements || "—"}`,
    `Ngôn ngữ: ${payload.locale || "—"}`,
    `Nguồn: ${payload.source || "website"}`,
  ];
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
