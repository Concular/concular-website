import type { DemoRequestInput, RegulationsChecklistInput } from "./validations";
import { ROLE_OPTIONS, CHALLENGE_OPTIONS } from "./validations";

const NOTIFY_EMAIL = "julius.schaeufele@concular.com";
const FROM_EMAIL = "noreply@concular.de";

function getRoleLabel(value: string): string {
  return ROLE_OPTIONS.find((o) => o.value === value)?.label ?? value;
}

function getChallengeLabel(value: string): string {
  return CHALLENGE_OPTIONS.find((o) => o.value === value)?.label ?? value;
}

export async function sendDemoRequestNotification(
  data: Omit<DemoRequestInput, "gdprConsent">
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[email] RESEND_API_KEY not set — logging demo request to console:", {
      name: `${data.firstName} ${data.lastName}`,
      email: data.email,
      company: data.company,
      role: getRoleLabel(data.role),
      challenge: getChallengeLabel(data.challenge),
    });
    return;
  }

  const { Resend } = await import("resend");
  const resend = new Resend(apiKey);

  await resend.emails.send({
    from: FROM_EMAIL,
    to: NOTIFY_EMAIL,
    subject: `New Concular demo request from ${data.firstName} ${data.lastName} (${data.company})`,
    html: `
      <h2>New Concular Demo Request</h2>
      <table cellpadding="8" style="border-collapse:collapse;font-family:sans-serif;">
        <tr><td style="color:#6b7280"><strong>Name</strong></td><td>${data.firstName} ${data.lastName}</td></tr>
        <tr><td style="color:#6b7280"><strong>Email</strong></td><td>${data.email}</td></tr>
        <tr><td style="color:#6b7280"><strong>Company</strong></td><td>${data.company}</td></tr>
        <tr><td style="color:#6b7280"><strong>Role</strong></td><td>${getRoleLabel(data.role)}</td></tr>
        <tr><td style="color:#6b7280"><strong>Challenge</strong></td><td>${getChallengeLabel(data.challenge)}</td></tr>
        ${data.country ? `<tr><td style="color:#6b7280"><strong>Country</strong></td><td>${data.country}</td></tr>` : ""}
        ${data.buildingCount ? `<tr><td style="color:#6b7280"><strong>Buildings</strong></td><td>${data.buildingCount}</td></tr>` : ""}
      </table>
      <p style="color:#6b7280;font-size:12px;margin-top:24px;">
        Submitted via concular.de · DSGVO consent given
      </p>
    `,
  });
}

export async function sendRegulationsChecklistNotification(
  data: Omit<RegulationsChecklistInput, "gdprConsent">
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[email] RESEND_API_KEY not set — skipping notification");
    return;
  }

  const { Resend } = await import("resend");
  const resend = new Resend(apiKey);

  await resend.emails.send({
    from: FROM_EMAIL,
    to: NOTIFY_EMAIL,
    subject: `Neuer Checklist-Download: ${data.firstName} (${data.email})`,
    html: `
      <h2>Neuer Download: EU Taxonomy & Embodied Carbon Regulatory Checklist</h2>
      <table cellpadding="8" style="border-collapse:collapse;">
        <tr><td><strong>Vorname</strong></td><td>${data.firstName}</td></tr>
        <tr><td><strong>E-Mail</strong></td><td>${data.email}</td></tr>
        <tr><td><strong>Rolle</strong></td><td>${getRoleLabel(data.role)}</td></tr>
      </table>
      <p style="color:#6b7280;font-size:12px;margin-top:24px;">
        Übermittelt via /regulations-checklist · DSGVO-Einwilligung erteilt
      </p>
    `,
  });
}
