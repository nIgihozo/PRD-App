import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/shell/page-shell";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { cx } from "@/lib/cx";
import { hasLocale, localeNames, locales } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

/** Screen 01: Welcome and language. */
export default async function WelcomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const m = getMessages(locale);
  const w = m.welcome;

  return (
    <PageShell locale={locale} messages={m}>
      <p className="text-body font-semibold text-brand-700">{w.eyebrow}</p>

      <h1 className="text-display font-bold text-ink">
        {w.titleLine1}
        <br />
        {w.titleLine2}
      </h1>

      <p className="text-body text-muted">{w.subtitle}</p>

      <section className="flex flex-col items-start gap-3 rounded-card border border-line bg-brand-100 p-4">
        <Badge tone="brand">{w.badge}</Badge>
        <p className="text-hero font-bold text-brand-700">
          {w.heroLine1}
          <br />
          {w.heroLine2}
        </p>
        <p className="text-body text-brand-700">{w.heroBody}</p>
      </section>

      <section aria-labelledby="choose-language" className="flex flex-col gap-2">
        <h2 id="choose-language" className="text-heading font-semibold text-ink">
          {w.chooseLanguageNative}
        </h2>
        <p className="text-body text-muted">{w.chooseLanguage}</p>
        <ul className="flex flex-col gap-2">
          {locales.map((code) => {
            const active = code === locale;
            return (
              <li key={code}>
                <Link
                  href={`/${code}`}
                  lang={code}
                  hrefLang={code}
                  aria-current={active ? "true" : undefined}
                  className={cx(
                    "flex min-h-14 items-start gap-3 rounded-card border border-line p-4 text-body transition-colors",
                    active
                      ? "bg-brand-75 font-semibold text-brand-700"
                      : "bg-surface text-ink hover:bg-brand-50",
                  )}
                >
                  <span className="flex-1">{localeNames[code]}</span>
                  <span
                    aria-hidden="true"
                    className={cx(
                      "text-heading",
                      active ? "text-brand-700" : "text-muted",
                    )}
                  >
                    {active ? "●" : "○"}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <ol className="flex flex-col gap-4">
        {w.steps.map((step, index) => (
          <li key={step.title} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="w-[34px] text-heading font-bold text-brand-700"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-1 flex-col gap-1">
              <p className="text-subhead font-semibold text-ink">{step.title}</p>
              <p className="text-body text-muted">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <ButtonLink href={`/${locale}/login`}>{w.start}</ButtonLink>

      <p className="text-body text-muted">{w.audience}</p>
    </PageShell>
  );
}
