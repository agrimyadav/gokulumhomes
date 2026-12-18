import { NextResponse } from "next/server";
import { normalisePhone, validateEnquiry, type Enquiry } from "@/lib/enquiry";

/**
 * Enquiry handler. Forwards to Formspree today; to switch to Resend later,
 * replace `deliver()` only.
 *
 * Env: FORMSPREE_FORM_ID (e.g. "xyzabcd"), set in Vercel → Settings → Environment Variables.
 */
async function deliver(e: Enquiry & { phone: string }) {
  const id = process.env.FORMSPREE_FORM_ID;
  if (!id) throw new Error("FORMSPREE_FORM_ID is not set");
  const res = await fetch(`https://formspree.io/f/${id}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      _subject: `Website enquiry: ${e.project}`,
      name: e.name,
      phone: `+91 ${e.phone}`,
      project: e.project,
      message: e.message || "(no message)",
      page: e.source || "",
    }),
  });
  if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
}

export async function POST(req: Request) {
  let body: Partial<Enquiry>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Bots fill the hidden field; pretend success and drop it.
  if (body.company) return NextResponse.json({ ok: true });

  const errors = validateEnquiry(body);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const clean = {
    name: String(body.name).trim().slice(0, 80),
    phone: normalisePhone(String(body.phone)),
    message: String(body.message ?? "").trim().slice(0, 1500),
    project: String(body.project).trim().slice(0, 120),
    source: String(body.source ?? "").slice(0, 200),
  };

  try {
    await deliver(clean);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[enquire]", err);
    return NextResponse.json(
      { ok: false, error: "We couldn't send this just now. Please call or WhatsApp us instead." },
      { status: 502 },
    );
  }
}
