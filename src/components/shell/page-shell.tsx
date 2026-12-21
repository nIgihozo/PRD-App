import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import { AppFooter } from "./app-footer";
import { AppHeader } from "./app-header";
import { BottomNav } from "./bottom-nav";
import { Sidebar } from "./sidebar";

/**
 * The frame around every screen.
 * - "public": a narrow, centred column (welcome, sign in)
 * - "app": signed-in layout with a sidebar on wide screens and a bottom bar on phones
 */
export function PageShell({
  locale,
  messages,
  variant = "public",
  children,
}: {
  locale: Locale;
  messages: Messages;
  variant?: "public" | "app";
  children: ReactNode;
}) {
  const isApp = variant === "app";

  return (
    <div className="flex min-h-dvh flex-col">
      <AppHeader locale={locale} messages={messages} workspace={isApp} />

      {isApp ? (
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 gap-10 px-5 pt-6 pb-7 lg:px-10 lg:pt-8 lg:pb-10">
          <Sidebar locale={locale} messages={messages} />
          <main
            id="main"
            className="mx-auto flex min-w-0 max-w-[640px] flex-1 flex-col gap-5 lg:mx-0 lg:max-w-none lg:gap-6"
          >
            {children}
          </main>
        </div>
      ) : (
        <main
          id="main"
          className="mx-auto flex w-full max-w-[480px] flex-1 flex-col gap-5 px-5 pt-6 pb-7 lg:pt-12"
        >
          {children}
        </main>
      )}

      {isApp ? <BottomNav locale={locale} messages={messages} /> : null}
      <AppFooter locale={locale} messages={messages} />
    </div>
  );
}
