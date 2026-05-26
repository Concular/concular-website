"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Checkbox } from "@/components/ui/Checkbox";
import { Badge } from "@/components/ui/Badge";

export default function DebugPage() {
  const [selectValue, setSelectValue] = useState("");
  const [checked, setChecked] = useState(false);
  const [inputValue, setInputValue] = useState("");

  return (
    <div className="min-h-screen bg-neutral-50 py-24 px-4 sm:px-6 lg:px-8 pt-32">
      <div className="mx-auto max-w-4xl space-y-16">
        <div>
          <h1 className="text-display-sm font-bold text-brand-800 mb-2">
            Design System Debug
          </h1>
          <p className="text-body-md text-neutral-500">
            Component showcase — all UI primitives and tokens
          </p>
        </div>

        {/* Colors */}
        <section>
          <h2 className="text-heading-lg font-semibold text-neutral-900 mb-6">
            Brand Colors
          </h2>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
            {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((shade) => (
              <div key={shade} className="flex flex-col gap-1">
                <div
                  className="h-10 rounded-md"
                  style={{ backgroundColor: `var(--color-brand-${shade})` }}
                />
                <span className="text-xs text-neutral-500 text-center">
                  {shade}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section>
          <h2 className="text-heading-lg font-semibold text-neutral-900 mb-6">
            Typography Scale
          </h2>
          <div className="space-y-4">
            <p className="text-display-xl font-bold text-brand-800">
              display-xl — 72px
            </p>
            <p className="text-display-lg font-bold text-brand-800">
              display-lg — 60px
            </p>
            <p className="text-display-md font-bold text-brand-800">
              display-md — 48px
            </p>
            <p className="text-display-sm font-bold text-brand-800">
              display-sm — 36px
            </p>
            <p className="text-heading-xl font-semibold">heading-xl — 30px</p>
            <p className="text-heading-lg font-semibold">heading-lg — 24px</p>
            <p className="text-heading-md font-semibold">heading-md — 20px</p>
            <p className="text-heading-sm font-semibold">heading-sm — 18px</p>
            <p className="text-body-lg">body-lg — 18px</p>
            <p className="text-body-md">body-md — 16px</p>
            <p className="text-body-sm">body-sm — 14px</p>
            <p className="text-label uppercase tracking-wider">
              label — 12px
            </p>
          </div>
        </section>

        {/* Buttons */}
        <section>
          <h2 className="text-heading-lg font-semibold text-neutral-900 mb-6">
            Buttons
          </h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="cta-large">CTA Large</Button>
            <Button variant="primary" disabled>
              Disabled
            </Button>
          </div>
        </section>

        {/* Badges */}
        <section>
          <h2 className="text-heading-lg font-semibold text-neutral-900 mb-6">
            Badges
          </h2>
          <div className="flex flex-wrap gap-3">
            <Badge variant="default">Default</Badge>
            <Badge variant="success">Erfolgreich</Badge>
            <Badge variant="warning">Warnung</Badge>
            <Badge variant="error">Fehler</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
        </section>

        {/* Cards */}
        <section>
          <h2 className="text-heading-lg font-semibold text-neutral-900 mb-6">
            Cards
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <Card>
              <p className="text-body-md text-neutral-700">
                Plain card body content
              </p>
            </Card>
            <Card
              header={
                <h3 className="text-heading-sm font-semibold">
                  Card with Header
                </h3>
              }
              footer={
                <p className="text-body-sm text-neutral-500">Card footer</p>
              }
            >
              <p className="text-body-md text-neutral-700">Card body content</p>
            </Card>
          </div>
        </section>

        {/* Form Inputs */}
        <section>
          <h2 className="text-heading-lg font-semibold text-neutral-900 mb-6">
            Form Inputs
          </h2>
          <div className="grid sm:grid-cols-2 gap-6 max-w-xl">
            <Input
              label="Name"
              placeholder="Max Mustermann"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <Input
              label="E-Mail"
              type="email"
              placeholder="max@beispiel.de"
              required
            />
            <Input
              label="Mit Fehler"
              placeholder="Ungültige Eingabe"
              error="Dieses Feld ist erforderlich"
            />
            <Input
              label="Mit Hinweis"
              placeholder="Optional"
              hint="Bitte mindestens 8 Zeichen"
            />
          </div>
        </section>

        {/* Select */}
        <section>
          <h2 className="text-heading-lg font-semibold text-neutral-900 mb-6">
            Select
          </h2>
          <div className="max-w-xs space-y-4">
            <Select
              label="Rolle"
              options={[
                { value: "eigentuemer", label: "Gebäudebesitzer" },
                { value: "bauunternehmen", label: "Bauunternehmen" },
                { value: "hersteller", label: "Hersteller" },
                { value: "berater", label: "Berater / Ingenieur" },
              ]}
              value={selectValue}
              onValueChange={setSelectValue}
              placeholder="Bitte auswählen"
            />
            <Select
              label="Mit Fehler"
              options={[{ value: "a", label: "Option A" }]}
              error="Bitte wählen Sie eine Option"
            />
          </div>
        </section>

        {/* Checkbox */}
        <section>
          <h2 className="text-heading-lg font-semibold text-neutral-900 mb-6">
            Checkbox
          </h2>
          <div className="space-y-4 max-w-md">
            <Checkbox
              label={
                <span>
                  Ich stimme der{" "}
                  <a href="/datenschutz" className="underline text-brand-700">
                    Datenschutzerklärung
                  </a>{" "}
                  zu.
                </span>
              }
              checked={checked}
              onCheckedChange={(v) => setChecked(v === true)}
              required
            />
            <Checkbox
              label="Newsletter abonnieren (optional)"
            />
            <Checkbox
              label="Mit Fehler"
              error="Bitte stimmen Sie zu"
            />
          </div>
        </section>

        {/* Shadows */}
        <section>
          <h2 className="text-heading-lg font-semibold text-neutral-900 mb-6">
            Shadows
          </h2>
          <div className="flex flex-wrap gap-8">
            {["shadow-sm", "shadow-md", "shadow-lg", "shadow-xl", "shadow-card"].map(
              (s) => (
                <div
                  key={s}
                  className={`bg-white rounded-xl p-6 w-32 h-20 flex items-center justify-center ${s}`}
                >
                  <span className="text-xs text-neutral-500">{s}</span>
                </div>
              )
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
