import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AgreementTypes } from "@/components/home/agreement-types";
import { AgreementsExplorer } from "@/components/home/agreements-explorer";
import { UsagePanel } from "@/components/home/usage-panel";
import { PageShell } from "@/components/shell/page-shell";
import { ButtonLink } from "@/components/ui/button";
import { Card, Notice } from "@/components/ui/card";
import { fmt, hasLocale, type Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { demoUsage, sampleAgreements } from "@/lib/mock/agreements";
import { requireUser } from "@/lib/server/session";

/** Screen 03: Home. */
export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const m = getMessages(locale);

  return (
    <PageShell locale={locale} messages={m} variant="app">
      {/* Reading the sign-in cookie happens at request time, so this part streams in. */}
      <Suspense fallback={<HomeSkeleton />}>
        <HomeContent locale={locale} />
      </Suspense>
    </PageShell>
  );
}

async function HomeContent({ locale }: { locale: Locale }) {
  const user = await requireUser(locale);
  const m = getMessages(locale);
  const h = m.home;
  const soon = `/${locale}/soon`;

  return (
    <>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between lg:gap-6">
        <div className="flex flex-col gap-5 lg:gap-2">
          <p className="text-body font-semibold text-brand-700 uppercase">
            {h.eyebrow}
          </p>
          <h1 className="text-display font-bold text-ink lg:text-[40px] lg:leading-[48px]">
            {fmt(h.greeting, { name: user.name })}
          </h1>
          <p className="text-body text-muted lg:hidden">{h.subtitleMobile}</p>
          <p className="hidden text-subhead text-muted lg:block">
            {h.subtitleDesktop}
          </p>
        </div>
        <ButtonLink href={soon} block={false} className="w-full lg:w-auto lg:min-w-[224px]">
          {`+  ${h.newAgreement}`}
        </ButtonLink>
      </div>

      <UsagePanel locale={locale} messages={m} used={demoUsage.used} />
      <AgreementTypes locale={locale} messages={m} />
      <AgreementsExplorer agreements={sampleAgreements} />

      <section id="help" className="scroll-mt-6">
        <Notice className="flex flex-col gap-5 lg:hidden">
          <p className="text-body">{h.helpNoticeMobile}</p>
        </Notice>
        <ButtonLink href={soon} variant="secondary" className="mt-5 lg:hidden">
          {h.getHelp}
        </ButtonLink>

        <Card className="hidden items-center justify-between gap-6 px-6 py-6 lg:flex">
          <div className="flex flex-col gap-1">
            <h2 className="text-heading font-semibold text-ink">{h.helpTitle}</h2>
            <p className="text-body text-muted">{h.helpBody}</p>
          </div>
          <ButtonLink
            href={soon}
            variant="secondary"
            block={false}
            className="min-w-[173px]"
          >
            {h.findHelp}
          </ButtonLink>
        </Card>
      </section>
    </>
  );
}

function HomeSkeleton() {
  return (
    <div aria-hidden="true" className="flex animate-pulse flex-col gap-5">
      <div className="h-4 w-16 rounded bg-line" />
      <div className="h-10 w-64 rounded bg-line" />
      <div className="h-[52px] rounded-control bg-line" />
      <div className="h-40 rounded-card bg-line" />
      <div className="h-32 rounded-card bg-line" />
    </div>
  );
}
