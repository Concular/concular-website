import { z } from "zod";

export const ROLE_OPTIONS = [
  { value: "asset_manager", label: "Asset Manager / Gebäudebesitzer" },
  { value: "building_owner", label: "Gebäudebesitzer" },
  { value: "constructor", label: "Bau- / Rückbauunternehmen" },
  { value: "architect", label: "Architekturbüro" },
  { value: "engineer", label: "Ingenieurbüro" },
  { value: "consultant", label: "Beratung" },
  { value: "manufacturer", label: "Hersteller" },
  { value: "other", label: "Sonstiges" },
] as const;

export type Role = (typeof ROLE_OPTIONS)[number]["value"];

export const CHALLENGE_OPTIONS = [
  { value: "regulatory", label: "Regulatorische Compliance" },
  { value: "material_docs", label: "Materialdokumentation" },
  { value: "demolition", label: "Rückbauplanung" },
  { value: "epd_lca", label: "EPD / LCA-Daten" },
  { value: "other", label: "Sonstiges" },
] as const;

export type Challenge = (typeof CHALLENGE_OPTIONS)[number]["value"];

export const demoRequestSchema = z.object({
  firstName: z.string().min(1, "Vorname ist erforderlich").max(100),
  lastName: z.string().min(1, "Nachname ist erforderlich").max(100),
  email: z
    .string()
    .min(1, "E-Mail-Adresse ist erforderlich")
    .email("Bitte eine gültige E-Mail-Adresse eingeben"),
  company: z.string().min(1, "Unternehmen ist erforderlich").max(200),
  role: z.enum(
    ROLE_OPTIONS.map((o) => o.value) as [Role, ...Role[]],
    { error: "Bitte Rolle auswählen" }
  ),
  challenge: z.enum(
    CHALLENGE_OPTIONS.map((o) => o.value) as [Challenge, ...Challenge[]],
    { error: "Bitte Hauptherausforderung auswählen" }
  ),
  country: z.string().max(100).optional(),
  buildingCount: z.string().optional(),
  gdprConsent: z.boolean().refine((v) => v === true, {
    message: "Bitte der Datenschutzerklärung zustimmen",
  }),
});

export type DemoRequestInput = z.infer<typeof demoRequestSchema>;

/* legacy — kept for backward compat */
export const regulationsChecklistSchema = z.object({
  firstName: z.string().min(1, "Vorname ist erforderlich").max(100),
  email: z
    .string()
    .min(1, "E-Mail-Adresse ist erforderlich")
    .email("Bitte gib eine gültige E-Mail-Adresse ein"),
  role: z.enum(
    ROLE_OPTIONS.map((o) => o.value) as [Role, ...Role[]],
    { error: "Bitte wähle deine Rolle aus" }
  ),
  gdprConsent: z.boolean().refine((v) => v === true, {
    message: "Bitte stimme der Datenschutzerklärung zu",
  }),
});

export type RegulationsChecklistInput = z.infer<typeof regulationsChecklistSchema>;
