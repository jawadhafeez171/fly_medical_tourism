import { Resend } from "resend";
import { z } from "zod";
import { getService } from "@/content/services";
import { enquirySchema } from "@/lib/enquiry";

const bodySchema = enquirySchema.extend({ token: z.string().max(4096).optional() });

const reply = (status: number, error?: "invalid" | "unavailable" | "challenge" | "failed") =>
  Response.json(error ? { error } : { ok: true }, { status });

async function passesChallenge(token: string | undefined) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token }),
  });
  const result: unknown = await response.json();
  return typeof result === "object" && result !== null && "success" in result && result.success === true;
}

export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return reply(400, "invalid");
  const { token, ...enquiry } = parsed.data;
  if (enquiry.website) return reply(200);

  const { RESEND_API_KEY, ENQUIRY_FROM_EMAIL, ENQUIRY_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_FROM_EMAIL || !ENQUIRY_TO_EMAIL) return reply(503, "unavailable");

  try {
    if (!(await passesChallenge(token))) return reply(403, "challenge");

    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: ENQUIRY_FROM_EMAIL,
      to: ENQUIRY_TO_EMAIL,
      replyTo: enquiry.email,
      subject: "New website enquiry",
      text: [
        `Interest: ${enquiry.interest}`,
        `Service: ${getService(enquiry.service)?.name ?? "Not sure yet"}`,
        `Travel: ${enquiry.timing}`,
        `Name: ${enquiry.name}`,
        `Country: ${enquiry.country}`,
        `Email: ${enquiry.email}`,
        `Phone: ${enquiry.phone || "Not given"}`,
        "",
        enquiry.message || "No message",
      ].join("\n"),
    });
    if (!error) return reply(200);
    console.error("Enquiry email rejected:", error.name);
  } catch (error) {
    console.error("Enquiry failed:", error instanceof Error ? error.name : "unknown");
  }
  return reply(502, "failed");
}
