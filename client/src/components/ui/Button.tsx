import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";

export type ButtonVariant =
  "gold" | "primary" | "outlinePrimary" | "outlineLight";

const buttonStyles: Record<ButtonVariant, string> = {
  gold: "border-transparent bg-gold-gradient text-ink shadow-md hover:brightness-105",
  primary: "border-transparent bg-maroon-800 text-white hover:bg-maroon-900",
  outlinePrimary:
    "border-maroon-800 bg-transparent text-maroon-800 hover:bg-maroon-800 hover:text-white",
  outlineLight: "border-white/70 bg-white/5 text-white hover:bg-white/15",
};

const baseStyles =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border px-6 text-xs font-bold transition duration-200 hover:-translate-y-0.5";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  children: ReactNode;
};

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <>
      <button
        className={`${baseStyles} ${buttonStyles[variant]} ${className}`}
        {...props}
      >
        {children}
      </button>
    </>
  );
}

type ButtonLinkProps = Omit<LinkProps, "className"> & {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <>
      <Link
        className={`${baseStyles} ${buttonStyles[variant]} ${className}`}
        {...props}
      >
        {children}
      </Link>
    </>
  );
}

export const buttonClasses = { ...buttonStyles, base: baseStyles };
