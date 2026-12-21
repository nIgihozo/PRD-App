import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export type Tone = "brand" | "ok" | "warn" | "neutral" | "soft";

const tones: Record<Tone, string> = {
  brand: "bg-brand-100 text-brand-700",
  soft: "bg-brand-50 text-brand-700",
  ok: "bg-ok-bg text-ok",
  warn: "bg-warn-bg text-warn",
  neutral: "bg-neutral-bg text-muted",
};

/** A small rounded label, used for plan names and agreement status. */
export function Badge({
  tone = "brand",
  children,
  className,
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full px-2.5 py-1 text-body font-medium whitespace-nowrap",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
