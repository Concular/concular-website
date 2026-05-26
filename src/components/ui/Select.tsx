"use client";

import * as RadixSelect from "@radix-ui/react-select";
import { ChevronDown, Check } from "lucide-react";
import { forwardRef, useId } from "react";

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  label: string;
  options: SelectOption[];
  placeholder?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  name?: string;
}

export const Select = forwardRef<HTMLButtonElement, SelectProps>(
  (
    {
      label,
      options,
      placeholder = "Bitte auswählen",
      value,
      onValueChange,
      error,
      required,
      disabled,
      name,
    },
    ref
  ) => {
    const id = useId();
    const errorId = `${id}-error`;

    return (
      <div className="flex flex-col gap-1.5">
        <label htmlFor={id} className="text-sm font-medium text-neutral-700">
          {label}
          {required && (
            <span className="ml-1 text-red-500" aria-hidden>
              *
            </span>
          )}
        </label>
        <RadixSelect.Root
          value={value}
          onValueChange={onValueChange}
          disabled={disabled}
          name={name}
        >
          <RadixSelect.Trigger
            ref={ref}
            id={id}
            aria-describedby={error ? errorId : undefined}
            aria-invalid={error ? "true" : undefined}
            className={`flex w-full items-center justify-between rounded-lg border px-4 py-2.5 text-sm
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800 focus-visible:ring-offset-1
              disabled:opacity-50 disabled:cursor-not-allowed
              data-[placeholder]:text-neutral-400
              ${
                error
                  ? "border-red-500 bg-red-50 text-neutral-900"
                  : "border-neutral-300 bg-white text-neutral-900 hover:border-neutral-400"
              }`}
          >
            <RadixSelect.Value placeholder={placeholder} />
            <RadixSelect.Icon>
              <ChevronDown className="h-4 w-4 text-neutral-500" />
            </RadixSelect.Icon>
          </RadixSelect.Trigger>
          <RadixSelect.Portal>
            <RadixSelect.Content
              className="z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-lg"
              position="popper"
              sideOffset={4}
            >
              <RadixSelect.Viewport className="p-1">
                {options.map((opt) => (
                  <RadixSelect.Item
                    key={opt.value}
                    value={opt.value}
                    className="flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-sm text-neutral-900 outline-none
                      hover:bg-brand-50 focus:bg-brand-50
                      data-[state=checked]:text-brand-800 data-[state=checked]:font-medium"
                  >
                    <RadixSelect.ItemIndicator>
                      <Check className="h-3.5 w-3.5 text-brand-800" />
                    </RadixSelect.ItemIndicator>
                    <RadixSelect.ItemText>{opt.label}</RadixSelect.ItemText>
                  </RadixSelect.Item>
                ))}
              </RadixSelect.Viewport>
            </RadixSelect.Content>
          </RadixSelect.Portal>
        </RadixSelect.Root>
        {error && (
          <p id={errorId} role="alert" className="text-xs text-red-600">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";
