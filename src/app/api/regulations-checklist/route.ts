import { NextResponse } from "next/server";
import { regulationsChecklistSchema } from "@/lib/validations";
import { sendRegulationsChecklistNotification } from "@/lib/email";
import { ZodError } from "zod";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  let data;
  try {
    data = regulationsChecklistSchema.parse(body);
  } catch (err) {
    if (err instanceof ZodError) {
      const fieldErrors = Object.fromEntries(
        err.issues.map((e) => [e.path.join("."), e.message])
      );
      return NextResponse.json({ errors: fieldErrors }, { status: 422 });
    }
    return NextResponse.json({ error: "Validation failed" }, { status: 400 });
  }

  try {
    await sendRegulationsChecklistNotification({
      firstName: data.firstName,
      email: data.email,
      role: data.role,
    });
  } catch (err) {
    console.error("[regulations-checklist] email error:", err);
    // don't block the download if email fails
  }

  return NextResponse.json({ success: true });
}
