import { notFound } from "next/navigation";
import { LoginForm } from "@/components/login/login-form";
import { PageShell } from "@/components/shell/page-shell";
import { ButtonLink } from "@/components/ui/button";
import { Notice } from "@/components/ui/card";
import { hasLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

/** Screen 02: Login with SMS. */
export default async function LoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const m = getMessages(locale);
  const t = m.login;

  return (
    <PageShell locale={locale} messages={m}>
      <p className="text-body font-semibold text-brand-700 uppercase">
        {t.eyebrow}
      </p>

      <h1 className="text-display font-bold text-ink">
        {t.titleLine1}
        <br />
        {t.titleLine2}
      </h1>

      <p className="text-body text-muted">{t.lead}</p>

      <LoginForm />

      <Notice>
        <p className="text-body">{t.notice}</p>
      </Notice>

      <p className="text-body text-muted">{t.agree}</p>

      <ButtonLink href={`/${locale}/soon`} variant="secondary">
        {t.readTerms}
      </ButtonLink>
    </PageShell>
  );
}
