import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { formatAmount, PRICING } from "@/lib/config/plans";
import { fmt, type Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";

/**
 * How many of the free sealed agreements are used.
 * Phones show a card with a bar; wide screens show a banner.
 */
export function UsagePanel({
  locale,
  messages,
  used,
}: {
  locale: Locale;
  messages: Messages;
  used: number;
}) {
  const u = messages.home.usage;
  const limit = PRICING.freeSealedContracts;
  const left = Math.max(0, limit - used);
  const price = formatAmount(PRICING.perContract.loan);
  const plansHref = `/${locale}/soon`;

  const leftText =
    left === 0
      ? fmt(u.none, { price })
      : left === 1
        ? u.leftOne
        : fmt(u.leftOther, { left });
  const headline =
    left === 0
      ? u.headlineNone
      : left === 1
        ? u.headlineOne
        : fmt(u.headlineOther, { left });

  return (
    <>
      {/* Phone */}
      <Card className="flex flex-col gap-3 lg:hidden">
        <div className="flex items-center gap-3">
          <h2 className="flex-1 text-subhead font-semibold text-ink">{u.title}</h2>
          <Badge tone="warn">{fmt(u.badge, { used, limit })}</Badge>
        </div>
        <Progress value={used} max={limit} label={u.title} />
        <p className="text-body text-muted">{leftText}</p>
        <ButtonLink href={plansHref} variant="secondary">
          {u.seePlans}
        </ButtonLink>
      </Card>

      {/* Wide screens */}
      <section className="hidden items-center justify-between gap-6 rounded-card border border-line bg-brand-100 px-6 py-6 lg:flex">
        <div className="flex flex-col gap-2">
          <h2 className="text-title font-bold text-brand-700">{headline}</h2>
          <p className="text-body text-brand-700">
            {fmt(u.detail, { limit, used, price })}
          </p>
        </div>
        <ButtonLink
          href={plansHref}
          variant="secondary"
          block={false}
          className="min-w-[200px] border-transparent"
        >
          {u.comparePlans}
        </ButtonLink>
      </section>
    </>
  );
}
