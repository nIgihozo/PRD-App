import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cx } from "@/lib/cx";
import { fmt, type Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import { PRICING } from "@/lib/config/plans";
import { demoUsage } from "@/lib/mock/agreements";

/** Left column on wide screens (the desktop design). */
export function Sidebar({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  const soon = `/${locale}/soon`;
  const nav = [
    { href: `/${locale}/home`, label: messages.nav.home, active: true },
    { href: `/${locale}/home#agreements`, label: messages.nav.agreements },
    { href: soon, label: messages.nav.newAgreement },
    { href: soon, label: messages.nav.verifyPdf },
    { href: `/${locale}/home#help`, label: messages.nav.helpAbunzi },
  ];
  const side = messages.home.side;

  return (
    <aside className="hidden w-[216px] shrink-0 flex-col gap-6 lg:flex">
      <div className="flex flex-col gap-3">
        <p className="text-body font-semibold text-muted uppercase">
          {messages.nav.workspace}
        </p>
        <nav aria-label={messages.nav.main}>
          <ul className="flex flex-col gap-3">
            {nav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  aria-current={item.active ? "page" : undefined}
                  className={cx(
                    "flex min-h-[50px] items-center rounded-tile px-4 text-body transition-colors",
                    item.active
                      ? "bg-brand-100 font-semibold text-brand-700"
                      : "text-muted hover:bg-brand-50",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <Card className="flex flex-col gap-3">
        <p className="text-subhead font-semibold text-ink">{side.yourPlan}</p>
        <p className="text-body text-muted">
          {fmt(side.planUsed, {
            used: demoUsage.used,
            limit: PRICING.freeSealedContracts,
          })}
        </p>
        <ButtonLink
          href={`/${locale}/soon`}
          variant="soft"
          className="min-h-[50px]"
        >
          {messages.home.usage.comparePlans}
        </ButtonLink>
      </Card>

      <div className="flex flex-col gap-2">
        <p className="text-subhead font-semibold text-ink">{side.helpHeading}</p>
        <p className="text-body text-muted">{side.helpText}</p>
        <Link
          href={soon}
          className="mt-3 flex min-h-12 items-center px-4 text-body text-muted hover:text-brand-700"
        >
          {side.talkToUs}
        </Link>
      </div>
    </aside>
  );
}
