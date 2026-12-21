import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import { LanguageSwitcher } from "./language-switcher";

/**
 * Top bar. On phones it has two rows (brand and plan, then language).
 * On wide screens it becomes one row, as in the desktop design.
 */
export function AppHeader({
  locale,
  messages,
  workspace = false,
}: {
  locale: Locale;
  messages: Messages;
  /** Show the "Personal workspace" label (signed-in screens). */
  workspace?: boolean;
}) {
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-3 px-5 pt-4 pb-3 lg:flex-row lg:items-center lg:gap-6 lg:px-10 lg:py-4">
        <div className="flex items-center gap-3 lg:contents">
          <Link
            href={`/${locale}`}
            className="flex-1 text-brand font-bold text-brand-700 lg:order-1 lg:w-[216px] lg:flex-none"
          >
            {messages.brand}
          </Link>
          <Badge tone="soft" className="lg:order-3">
            {messages.common.planFree}
          </Badge>
        </div>

        <p className="hidden text-body text-muted lg:order-2 lg:block lg:flex-1">
          {workspace ? messages.common.personalWorkspace : null}
        </p>

        <div className="flex items-center gap-1 lg:order-4">
          <span className="flex-1 text-body text-muted lg:flex-none lg:pr-2">
            {messages.common.language}
          </span>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
