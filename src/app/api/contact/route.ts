import { NextRequest, NextResponse } from "next/server";
import { demoRequestSchema } from "@/lib/validations";
import { sendDemoRequestNotification } from "@/lib/email";

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  const allowedOrigin = siteUrl
    ? new URL(siteUrl).origin
    : host
    ? `https://${host}`
    : null;

  if (origin && allowedOrigin && origin !== allowedOrigin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const result = demoRequestSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: result.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { gdprConsent: _, ...data } = result.data;

  try {
    await sendDemoRequestNotification(data);
  } catch (err) {
    console.error("[contact] Email send failed:", err);
  }

  return NextResponse.json({ success: true });
}
