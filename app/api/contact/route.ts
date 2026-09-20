import { env } from "cloudflare:workers";

export const runtime = "edge";

type ContactPayload = { name?: string; email?: string; company?: string; service?: string; message?: string; website?: string };

function clean(value: unknown, max = 2000) { return String(value ?? "").trim().slice(0, max); }
function escapeHtml(value: string) { return value.replace(/[&<>'"]/g, character => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", "'":"&#39;", '"':"&quot;" }[character] ?? character)); }

export async function POST(request: Request) {
  try {
    const data = await request.json() as ContactPayload;
    if (clean(data.website)) return Response.json({ ok: true });
    const name = clean(data.name, 100);
    const email = clean(data.email, 180).toLowerCase();
    const company = clean(data.company, 140);
    const service = clean(data.service, 120);
    const message = clean(data.message, 4000);
    if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || !service || message.length < 20) return Response.json({ message: "Please complete your name, email, service and project details." }, { status: 400 });
    const apiKey = (env as unknown as { RESEND_API_KEY?: string }).RESEND_API_KEY;
    if (!apiKey) return Response.json({ message: "Email is temporarily unavailable. Please email hello@roedrop.com." }, { status: 503 });
    const response = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" }, body: JSON.stringify({
      from: "Roedrop Website <hello@roedrop.com>",
      to: ["itsmanjit007@gmail.com"],
      reply_to: email,
      subject: `New ${service} enquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || "Not provided"}\nService: ${service}\n\n${message}`,
      html: `<h2>New website enquiry</h2><p><strong>Name:</strong> ${escapeHtml(name)}<br><strong>Email:</strong> ${escapeHtml(email)}<br><strong>Company:</strong> ${escapeHtml(company || "Not provided")}<br><strong>Service:</strong> ${escapeHtml(service)}</p><p>${escapeHtml(message).replace(/\n/g,"<br>")}</p>`
    }) });
    if (!response.ok) { console.error("Resend rejected contact email", response.status, await response.text()); return Response.json({ message: "We could not send your enquiry. Please email hello@roedrop.com." }, { status: 502 }); }
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact form error", error);
    return Response.json({ message: "We could not send your enquiry. Please email hello@roedrop.com." }, { status: 500 });
  }
}
