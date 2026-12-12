import type { ReactNode } from "react";

type FormFieldProps = {
  label: string;
  children: ReactNode;
  className?: string;
  required?: boolean;
};

export const formControlClasses =
  "h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm text-ink outline-none transition focus:border-maroon-800 focus:ring-2 focus:ring-maroon-800/15";

export function FormField({
  label,
  children,
  className = "",
  required = true,
}: FormFieldProps) {
  return (
    <>
      <label
        className={`flex min-w-0 flex-col gap-2 text-xs font-semibold text-ink ${className}`}
      >
        <span className="inline-flex items-baseline gap-1">
          {label}
          {required && (
            <span className="text-danger-text" aria-hidden="true">
              *
            </span>
          )}
        </span>
        {children}
      </label>
    </>
  );
}
