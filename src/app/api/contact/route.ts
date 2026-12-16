import { NextResponse } from "next/server";

type Payload = { name?: string; email?: string; company?: string; phone?: string; service?: string; message?: string; website?: string; industry?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let data: Payload;
  try {
    data = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot field: real users never fill it.
  if (data.website) return NextResponse.json({ ok: true });

  const name = (data.name ?? "").trim().slice(0, 120);
  const email = (data.email ?? "").trim().slice(0, 200);
  const message = (data.message ?? "").trim().slice(0, 5000);
  if (!name || !EMAIL_RE.test(email) || message.length < 10) {
    return NextResponse.json({ ok: false, error: "Please add your name, a valid email and a short message." }, { status: 422 });
  }

  const industry = (data.industry ?? "").trim().slice(0, 80);
  const service = (data.service ?? "").trim().slice(0, 80);
  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${(data.company ?? "").trim() || "-"}`,
    `Phone: ${(data.phone ?? "").trim().slice(0, 40) || "-"}`,
    `Service: ${service || "Not sure yet"}`,
    ...(industry ? [`Industry page: ${industry}`] : []),
    "",
    message,
  ];

  // Sends through Resend when RESEND_API_KEY and CONTACT_TO are set in .env.local.
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (key && to) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM ?? "SLB Website <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `Consultation request from ${name}${service ? ` (${service})` : ""}`,
        text: lines.join("\n"),
      }),
    });
    if (!res.ok) return NextResponse.json({ ok: false, error: "Could not send right now. Please email us directly." }, { status: 502 });
  } else {
    console.log("[contact] RESEND_API_KEY not set; enquiry received:\n" + lines.join("\n"));
  }

  return NextResponse.json({ ok: true });
}
