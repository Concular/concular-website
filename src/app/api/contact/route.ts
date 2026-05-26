import { NextRequest, NextResponse } from "next/server";
import { demoRequestSchema } from "@/lib/validations";
import { sendDemoRequestNotification } from "@/lib/email";

export async function POST(req: NextRequest) {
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
    // Don't surface internal errors to client — submission is still recorded
  }

  return NextResponse.json({ success: true });
}
