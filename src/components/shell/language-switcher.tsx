"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "@/lib/cx";
import { locales } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/provider";

/** RW / EN / FR tiles. Switching keeps the person on the same page. */
export function LanguageSwitcher() {
  const pathname = usePathname();
  const { locale, messages } = useI18n();
  const rest = pathname.replace(new RegExp(`^/(${locales.join("|")})(?=/|$)`), "");

  return (
    <div
      role="group"
      aria-label={messages.common.language}
      className="flex items-center gap-1"
    >
      {locales.map((code) => {
        const active = code === locale;
        return (
          <Link
            key={code}
            href={`/${code}${rest}`}
            lang={code}
            hrefLang={code}
            aria-current={active ? "true" : undefined}
            className={cx(
              "flex size-12 items-center justify-center rounded-tile text-body transition-colors",
              active
                ? "bg-brand-100 font-bold text-brand-700"
                : "font-medium text-muted hover:bg-brand-50",
            )}
          >
            {code.toUpperCase()}
          </Link>
        );
      })}
    </div>
  );
}
