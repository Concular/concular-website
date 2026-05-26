"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "cta-large";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-800 text-white hover:bg-brand-700 active:bg-brand-900 focus-visible:ring-2 focus-visible:ring-brand-800 focus-visible:ring-offset-2 px-5 py-2.5 text-sm font-medium rounded-lg transition-colors",
  secondary:
    "border border-brand-800 text-brand-800 bg-transparent hover:bg-brand-50 active:bg-brand-100 focus-visible:ring-2 focus-visible:ring-brand-800 focus-visible:ring-offset-2 px-5 py-2.5 text-sm font-medium rounded-lg transition-colors",
  ghost:
    "text-brand-800 bg-transparent hover:bg-brand-50 active:bg-brand-100 focus-visible:ring-2 focus-visible:ring-brand-800 focus-visible:ring-offset-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors",
  "cta-large":
    "bg-brand-800 text-white hover:bg-brand-700 active:bg-brand-900 focus-visible:ring-2 focus-visible:ring-brand-800 focus-visible:ring-offset-2 px-8 py-4 text-base font-semibold rounded-xl transition-colors shadow-lg hover:shadow-xl",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", className = "", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`inline-flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
