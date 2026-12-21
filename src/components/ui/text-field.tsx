import type { ComponentProps } from "react";
import { cx } from "@/lib/cx";

/** A labelled input with room for an error message. */
export function TextField({
  label,
  id,
  error,
  className,
  inputClassName,
  ...props
}: Omit<ComponentProps<"input">, "id"> & {
  id: string;
  label: string;
  error?: string | null;
  inputClassName?: string;
}) {
  const errorId = `${id}-error`;
  return (
    <div className={cx("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-body font-semibold text-ink">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cx(
          "min-h-[54px] w-full rounded-control border bg-surface px-4 py-3 text-body text-ink placeholder:text-muted/70",
          error ? "border-danger" : "border-line",
          inputClassName,
        )}
        {...props}
      />
      {error ? (
        <p id={errorId} role="alert" className="text-body text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
