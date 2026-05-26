"use client";

import * as RadixCheckbox from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import { useId } from "react";

interface CheckboxProps {
  id?: string;
  label: React.ReactNode;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  name?: string;
}

export function Checkbox({
  id: externalId,
  label,
  checked,
  onCheckedChange,
  error,
  required,
  disabled,
  name,
}: CheckboxProps) {
  const generatedId = useId();
  const id = externalId ?? generatedId;
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-start gap-3">
        <RadixCheckbox.Root
          id={id}
          name={name}
          checked={checked}
          onCheckedChange={(val) => onCheckedChange?.(val === true)}
          disabled={disabled}
          required={required}
          aria-describedby={error ? errorId : undefined}
          aria-invalid={error ? "true" : undefined}
          className={`mt-0.5 h-5 w-5 shrink-0 rounded border-2 transition-colors
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800 focus-visible:ring-offset-2
            disabled:opacity-50 disabled:cursor-not-allowed
            data-[state=checked]:bg-brand-800 data-[state=checked]:border-brand-800
            ${error ? "border-red-500" : "border-neutral-300 hover:border-brand-600"}`}
        >
          <RadixCheckbox.Indicator className="flex items-center justify-center">
            <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />
          </RadixCheckbox.Indicator>
        </RadixCheckbox.Root>
        <label
          htmlFor={id}
          className="text-sm text-neutral-700 leading-relaxed cursor-pointer select-none"
        >
          {label}
          {required && (
            <span className="ml-1 text-red-500" aria-hidden>
              *
            </span>
          )}
        </label>
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-xs text-red-600 pl-8">
          {error}
        </p>
      )}
    </div>
  );
}
