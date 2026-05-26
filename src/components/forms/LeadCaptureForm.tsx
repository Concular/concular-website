"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { sendGAEvent } from "@next/third-parties/google";
import { demoRequestSchema, type DemoRequestInput, ROLE_OPTIONS, CHALLENGE_OPTIONS } from "@/lib/validations";

export function LeadCaptureForm() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<DemoRequestInput>({
    resolver: zodResolver(demoRequestSchema),
    defaultValues: { gdprConsent: false },
  });

  const gdprConsent = watch("gdprConsent");

  const onSubmit = async (data: DemoRequestInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setServerError(err.error ?? "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.");
        return;
      }
      sendGAEvent("event", "generate_lead", { form_name: "demo_request" });
      setSubmitted(true);
    } catch {
      setServerError("Verbindungsfehler. Bitte überprüfen Sie Ihre Internetverbindung.");
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="w-14 h-14 rounded-full bg-brand-800 flex items-center justify-center mx-auto mb-4">
          <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-neutral-900 mb-2">Vielen Dank!</h3>
        <p className="text-neutral-600">Wir melden uns innerhalb eines Werktags bei Ihnen.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Name row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Vorname" error={errors.firstName?.message} required>
          <input
            {...register("firstName")}
            type="text"
            autoComplete="given-name"
            placeholder="Anna"
            className={inputClass(!!errors.firstName)}
          />
        </Field>
        <Field label="Nachname" error={errors.lastName?.message} required>
          <input
            {...register("lastName")}
            type="text"
            autoComplete="family-name"
            placeholder="Müller"
            className={inputClass(!!errors.lastName)}
          />
        </Field>
      </div>

      <Field label="Geschäftliche E-Mail" error={errors.email?.message} required>
        <input
          {...register("email")}
          type="email"
          autoComplete="email"
          placeholder="anna@unternehmen.de"
          className={inputClass(!!errors.email)}
        />
      </Field>

      <Field label="Unternehmen" error={errors.company?.message} required>
        <input
          {...register("company")}
          type="text"
          autoComplete="organization"
          placeholder="Musterfirma GmbH"
          className={inputClass(!!errors.company)}
        />
      </Field>

      <Field label="Ihre Rolle" error={errors.role?.message} required>
        <select {...register("role")} className={inputClass(!!errors.role)} defaultValue="">
          <option value="" disabled>Bitte auswählen…</option>
          {ROLE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </Field>

      <Field label="Ihre größte Herausforderung" error={errors.challenge?.message} required>
        <select {...register("challenge")} className={inputClass(!!errors.challenge)} defaultValue="">
          <option value="" disabled>Bitte auswählen…</option>
          {CHALLENGE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </Field>

      <Field label="Wie viele Gebäude in Ihrem Portfolio / Projektpipeline?" error={undefined}>
        <input
          {...register("buildingCount")}
          type="text"
          placeholder="z.B. 15 (optional)"
          className={inputClass(false)}
        />
      </Field>

      {/* GDPR checkbox */}
      <div className="flex items-start gap-3 pt-2">
        <CheckboxPrimitive.Root
          id="gdprConsent"
          checked={gdprConsent}
          onCheckedChange={(checked) => setValue("gdprConsent", checked === true, { shouldValidate: true })}
          className={`mt-0.5 h-5 w-5 flex-shrink-0 rounded border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800 focus-visible:ring-offset-2 ${
            gdprConsent ? "bg-brand-800 border-brand-800" : "bg-white border-neutral-300"
          } ${errors.gdprConsent ? "border-red-500" : ""}`}
          aria-describedby={errors.gdprConsent ? "gdpr-error" : undefined}
        >
          <CheckboxPrimitive.Indicator>
            <svg className="w-3 h-3 text-white mx-auto" fill="none" viewBox="0 0 12 12" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2 6l3 3 5-5" />
            </svg>
          </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
        <div>
          <label htmlFor="gdprConsent" className="text-sm text-neutral-700 cursor-pointer">
            Ich stimme zu, von Concular zu meiner Anfrage kontaktiert zu werden.{" "}
            <a href="/datenschutz" className="text-brand-700 hover:underline">Datenschutzerklärung</a>
          </label>
          {errors.gdprConsent && (
            <p id="gdpr-error" className="mt-1 text-xs text-red-600" role="alert">
              {errors.gdprConsent.message}
            </p>
          )}
        </div>
      </div>

      {serverError && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3" role="alert">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full inline-flex items-center justify-center bg-brand-800 text-white hover:bg-brand-700 active:bg-brand-900 disabled:opacity-60 disabled:cursor-not-allowed px-8 py-4 text-base font-semibold rounded-xl transition-colors shadow-lg hover:shadow-xl"
      >
        {isSubmitting ? "Wird gesendet…" : "Demo-Termin anfragen"}
      </button>
    </form>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-lg border px-4 py-2.5 text-sm text-neutral-900 bg-white placeholder-neutral-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-800 focus:border-transparent ${
    hasError ? "border-red-400 focus:ring-red-400" : "border-neutral-300 hover:border-neutral-400"
  }`;
}

interface FieldProps {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}

function Field({ label, error, required, children }: FieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-neutral-700 mb-1.5">
        {label}
        {required && <span className="text-red-500 ml-0.5" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1 text-xs text-red-600" role="alert">{error}</p>
      )}
    </div>
  );
}
