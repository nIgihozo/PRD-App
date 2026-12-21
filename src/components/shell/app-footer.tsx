import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";

export function AppFooter({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  const soon = `/${locale}/soon`;
  return (
    <footer className="bg-surface">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-5 pt-4 pb-5 lg:px-10">
        <p className="text-body text-muted">{messages.common.tagline}</p>
        <nav
          aria-label={messages.common.privacy}
          className="hidden items-center gap-6 text-body font-medium text-brand-700 lg:flex"
        >
          <Link href={soon}>{messages.common.help}</Link>
          <Link href={soon}>{messages.common.terms}</Link>
          <Link href={soon}>{messages.common.privacy}</Link>
        </nav>
      </div>
    </footer>
  );
}
