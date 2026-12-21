import type { ComponentProps } from "react";
import { cx } from "@/lib/cx";

/** The white rounded box used for most content. */
export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cx("rounded-card border border-line bg-surface p-4", className)}
      {...props}
    />
  );
}

/** A tinted box for tips and warnings. */
export function Notice({
  className,
  tone = "info",
  ...props
}: ComponentProps<"div"> & { tone?: "info" | "danger" }) {
  return (
    <div
      className={cx(
        "rounded-card p-4",
        tone === "info" && "bg-brand-75 text-brand-700",
        tone === "danger" && "bg-danger-bg text-danger",
        className,
      )}
      {...props}
    />
  );
}
