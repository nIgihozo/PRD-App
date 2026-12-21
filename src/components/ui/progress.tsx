/** A thin bar that shows how much of something is used. */
export function Progress({
  value,
  max,
  label,
}: {
  value: number;
  max: number;
  label: string;
}) {
  const percent = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className="h-2 w-full overflow-hidden rounded-[5px] bg-line"
    >
      <div
        className="h-full rounded-[5px] bg-brand-600 transition-[width]"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
