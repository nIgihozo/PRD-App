import Link from "next/link";
import { cx } from "@/lib/cx";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";

const order = ["loan", "general", "other"] as const;

/** "What would you like to make?" Loan is built first; the others follow. */
export function AgreementTypes({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  return (
    <section aria-labelledby="make-title" className="flex flex-col gap-3">
      <h2 id="make-title" className="text-subhead font-semibold text-ink lg:text-heading">
        {messages.home.makeTitle}
      </h2>
      <ul className="grid gap-2 lg:grid-cols-3 lg:gap-4">
        {order.map((kind) => {
          const type = messages.home.types[kind];
          return (
            <li key={kind}>
              <Link
                href={`/${locale}/soon`}
                className={cx(
                  "flex h-full min-h-[52px] flex-col justify-center gap-2 rounded-card border border-line p-4 transition-colors hover:border-brand-600 lg:min-h-[136px] lg:justify-start lg:p-5",
                  kind === "loan"
                    ? "bg-brand-100 lg:bg-surface"
                    : "bg-surface",
                )}
              >
                <span className="text-body font-semibold text-brand-700 lg:text-heading">
                  {type.title}
                </span>
                <span className="hidden text-body text-muted lg:block">
                  {type.body}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
