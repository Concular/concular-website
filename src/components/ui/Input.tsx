import { InputHTMLAttributes, forwardRef, useId } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, className = "", id, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;
    const hintId = `${inputId}-hint`;

    return (
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-neutral-700"
        >
          {label}
          {props.required && (
            <span className="ml-1 text-red-500" aria-hidden>
              *
            </span>
          )}
        </label>
        <input
          ref={ref}
          id={inputId}
          aria-describedby={
            [error ? errorId : "", hint ? hintId : ""].filter(Boolean).join(" ") || undefined
          }
          aria-invalid={error ? "true" : undefined}
          className={`block w-full rounded-lg border px-4 py-2.5 text-sm text-neutral-900 placeholder-neutral-400
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800 focus-visible:ring-offset-1
            disabled:opacity-50 disabled:bg-neutral-50
            ${error
              ? "border-red-500 bg-red-50"
              : "border-neutral-300 bg-white hover:border-neutral-400"
            } ${className}`}
          {...props}
        />
        {hint && !error && (
          <p id={hintId} className="text-xs text-neutral-500">
            {hint}
          </p>
        )}
        {error && (
          <p id={errorId} role="alert" className="text-xs text-red-600">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
