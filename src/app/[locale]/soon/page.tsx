import { notFound } from "next/navigation";
import { PageShell } from "@/components/shell/page-shell";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { hasLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

/** A friendly stop for screens that arrive in later releases. */
export default async function SoonPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const m = getMessages(locale);

  return (
    <PageShell locale={locale} messages={m}>
      <p className="text-body font-semibold text-brand-700 uppercase">
        {m.soon.eyebrow}
      </p>
      <h1 className="text-display font-bold text-ink">{m.soon.title}</h1>
      <Card>
        <p className="text-body text-muted">{m.soon.body}</p>
      </Card>
      <ButtonLink href={`/${locale}/home`}>{m.soon.back}</ButtonLink>
    </PageShell>
  );
}
