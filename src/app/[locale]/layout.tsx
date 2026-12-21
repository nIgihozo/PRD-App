import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "../globals.css";
import { hasLocale, locales } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { I18nProvider } from "@/lib/i18n/provider";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const messages = getMessages(locale);
  return {
    title: { default: messages.meta.title, template: `%s · ${messages.brand}` },
    description: messages.meta.description,
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0369a1",
};

/** The root layout. The language is part of the address: /rw, /en, /fr. */
export default async function LocaleLayout({
  children,
  params,
}: Props & { children: ReactNode }) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const messages = getMessages(locale);

  return (
    <html lang={locale}>
      <body>
        <a
          href="#main"
          className="sr-only rounded-control bg-brand-700 px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
        >
          {messages.common.skipToContent}
        </a>
        <I18nProvider locale={locale} messages={messages}>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
