import Link from "next/link";
import type { ComponentProps } from "react";
import { cx } from "@/lib/cx";

type Variant = "primary" | "secondary" | "soft";

const base =
  "inline-flex min-h-[52px] items-center justify-center rounded-control px-4 py-3 text-center text-body font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-brand-700 text-white hover:bg-brand-800",
  secondary: "border border-line bg-surface text-brand-700 hover:bg-brand-50",
  soft: "bg-brand-100 text-brand-700 hover:bg-brand-200",
};

type Shared = { variant?: Variant; block?: boolean };

/** A button. Full width by default, as in the mobile design. */
export function Button({
  variant = "primary",
  block = true,
  className,
  type = "button",
  ...props
}: Shared & ComponentProps<"button">) {
  return (
    <button
      type={type}
      className={cx(base, variants[variant], block && "w-full", className)}
      {...props}
    />
  );
}

/** A link that looks like a button. */
export function ButtonLink({
  variant = "primary",
  block = true,
  className,
  ...props
}: Shared & ComponentProps<typeof Link>) {
  return (
    <Link
      className={cx(base, variants[variant], block && "w-full", className)}
      {...props}
    />
  );
}
