import Link from "next/link";
import { cx } from "@/lib/cx";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";

/** Phone-only navigation at the bottom of the screen. */
export function BottomNav({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  const items = [
    { href: `/${locale}/home`, label: messages.nav.home, active: true },
    { href: `/${locale}/home#agreements`, label: messages.nav.agreements },
    { href: `/${locale}/home#help`, label: messages.nav.help },
  ];

  return (
    <nav
      aria-label={messages.nav.main}
      className="sticky bottom-0 z-10 border-t border-line bg-surface lg:hidden"
    >
      <ul className="mx-auto flex max-w-[640px] items-start justify-between px-5 pt-2 pb-3">
        {items.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={cx(
                "flex min-h-12 items-center text-body",
                item.active ? "font-semibold text-brand-700" : "text-muted",
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
