import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { business } from "@/content/business";
import { sendTelegramMessage } from "@/lib/telegram";

export const runtime = "nodejs";

const BookingSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(10),
  email: z.string().email().optional().or(z.literal("")),
  serviceType: z.enum(["house", "upholstery"]),
  serviceSubtype: z.string().min(1),
  city: z.string().min(1),
  homeSize: z.string().optional(),
  itemDetails: z.string().optional(),
  preferredDate: z.string().optional(),
  preferredTime: z.string().optional(),
  notes: z.string().max(500).optional(),
});

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function formatBookingText(d: z.infer<typeof BookingSchema>) {
  const lines: string[] = [];
  lines.push(`<b>🧹 New booking — ${business.brand}</b>`);
  lines.push("");
  lines.push(`<b>Name:</b> ${escapeHtml(d.name)}`);
  lines.push(`<b>Phone:</b> ${escapeHtml(d.phone)}`);
  if (d.email) lines.push(`<b>Email:</b> ${escapeHtml(d.email)}`);
  lines.push(`<b>Service:</b> ${escapeHtml(d.serviceType)} → ${escapeHtml(d.serviceSubtype)}`);
  lines.push(`<b>City:</b> ${escapeHtml(d.city)}`);
  if (d.homeSize) lines.push(`<b>Home size:</b> ${escapeHtml(d.homeSize)}`);
  if (d.itemDetails) lines.push(`<b>Items:</b> ${escapeHtml(d.itemDetails)}`);
  if (d.preferredDate) lines.push(`<b>Preferred date:</b> ${escapeHtml(d.preferredDate)}`);
  if (d.preferredTime) lines.push(`<b>Preferred time:</b> ${escapeHtml(d.preferredTime)}`);
  if (d.notes) {
    lines.push("");
    lines.push(`<b>Notes:</b>`);
    lines.push(escapeHtml(d.notes));
  }
  return lines.join("\n");
}

async function sendEmail(data: z.infer<typeof BookingSchema>, text: string) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.BOOKING_EMAIL_TO || business.email;
  const from = process.env.RESEND_FROM || `${business.brand} Bookings <bookings@${new URL(business.url).hostname}>`;
  if (!key || !to) return { ok: false, skipped: "no-creds" as const };

  const resend = new Resend(key);
  const subject = `New booking — ${data.name} · ${data.serviceSubtype}`;
  const html = text.replace(/\n/g, "<br>");

  try {
    const r = await resend.emails.send({
      from,
      to: [to],
      subject,
      html,
      replyTo: data.email || undefined,
    });
    return { ok: !r.error, status: r.error ? 500 : 200 };
  } catch (e) {
    console.error("[booking] resend failed", e);
    return { ok: false, status: 500 };
  }
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad-json" }, { status: 400 });
  }

  const parsed = BookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "validation", details: parsed.error.flatten() }, { status: 400 });
  }

  const data = parsed.data;
  const text = formatBookingText(data);

  const [tg, em] = await Promise.all([sendTelegramMessage(text), sendEmail(data, text)]);

  if (!tg.ok && !em.ok) {
    console.error("[booking] all-channels-failed", { tg, em });
    return NextResponse.json({ ok: false, error: "delivery-failed" }, { status: 502 });
  }

  console.info("[booking] delivered", { tg, em });
  return NextResponse.json({ ok: true });
}
