"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Checkbox } from "@/components/ui/Checkbox";
import { Button } from "@/components/ui/Button";
import { Download, CheckCircle2 } from "lucide-react";
import {
  regulationsChecklistSchema,
  ROLE_OPTIONS,
  type RegulationsChecklistInput,
} from "@/lib/validations";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function RegulationsChecklistForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegulationsChecklistInput>({
    resolver: zodResolver(regulationsChecklistSchema),
    defaultValues: { gdprConsent: false },
  });

  async function onSubmit(data: RegulationsChecklistInput) {
    setStatus("submitting");
    setServerError(null);

    try {
      const res = await fetch("/api/regulations-checklist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.error ?? "Submission failed");
      }

      // Trigger PDF download
      const link = document.createElement("a");
      link.href = "/eu-taxonomy-checklist.pdf";
      link.download = "Concular_EU_Taxonomy_Regulatory_Checklist_DACH.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
      setServerError(
        "Es ist ein Fehler aufgetreten. Bitte versuche es erneut oder schreib uns an hello@concular.de."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="bg-white rounded-2xl shadow-card p-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-100 mb-6">
          <CheckCircle2 className="w-8 h-8 text-brand-800" />
        </div>
        <h2 className="text-xl font-bold text-neutral-900 mb-3">
          Dein Download startet sofort!
        </h2>
        <p className="text-neutral-600 mb-6 leading-relaxed">
          Die Checkliste wurde auf deinem Gerät gespeichert. Wir haben dir außerdem eine
          Kopie an <strong>{undefined}</strong> geschickt.
        </p>
        <p className="text-sm text-neutral-500">
          Möchtest du sehen, wie Concular dir hilft, diese Anforderungen in deinem Portfolio
          umzusetzen?
        </p>
        <a
          href="/#kontakt"
          className="mt-4 inline-flex items-center justify-center bg-brand-800 text-white hover:bg-brand-700 px-6 py-3 text-sm font-medium rounded-lg transition-colors"
        >
          Demo buchen
        </a>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-card p-8">
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-700 bg-brand-50 px-3 py-1.5 rounded-full mb-4">
          <Download className="w-3.5 h-3.5" />
          Kostenlos herunterladen
        </div>
        <h2 className="text-xl font-bold text-neutral-900">
          Jetzt Checkliste anfordern
        </h2>
        <p className="text-sm text-neutral-500 mt-1">
          Sofortiger PDF-Download nach Absenden des Formulars.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <Input
          label="Vorname"
          placeholder="Max"
          required
          autoComplete="given-name"
          error={errors.firstName?.message}
          {...register("firstName")}
        />

        <Input
          label="Work-E-Mail"
          type="email"
          placeholder="max@unternehmen.de"
          required
          autoComplete="work email"
          error={errors.email?.message}
          {...register("email")}
        />

        <Controller
          name="role"
          control={control}
          render={({ field }) => (
            <Select
              label="Rolle"
              options={ROLE_OPTIONS.map((o) => ({ value: o.value, label: o.label }))}
              placeholder="Bitte auswählen"
              required
              value={field.value}
              onValueChange={field.onChange}
              error={errors.role?.message}
            />
          )}
        />

        <Controller
          name="gdprConsent"
          control={control}
          render={({ field }) => (
            <Checkbox
              required
              checked={field.value}
              onCheckedChange={field.onChange}
              error={errors.gdprConsent?.message}
              label={
                <>
                  Ich stimme der{" "}
                  <a
                    href="/datenschutz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-brand-700 hover:text-brand-900"
                  >
                    Datenschutzerklärung
                  </a>{" "}
                  zu und willige ein, dass Concular meine Daten zur Bearbeitung meiner
                  Anfrage verarbeitet.
                </>
              }
            />
          )}
        />

        {serverError && (
          <p role="alert" className="text-sm text-red-600 bg-red-50 px-4 py-3 rounded-lg">
            {serverError}
          </p>
        )}

        <Button
          type="submit"
          variant="cta-large"
          disabled={status === "submitting"}
          className="w-full"
        >
          {status === "submitting" ? (
            "Wird verarbeitet…"
          ) : (
            <>
              <Download className="w-4 h-4 mr-2" />
              Checkliste jetzt herunterladen
            </>
          )}
        </Button>

        <p className="text-xs text-neutral-400 text-center">
          Keine Werbung. Kein Spam. Jederzeit abbestellbar.
        </p>
      </form>
    </div>
  );
}
