"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Badge, type Tone } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cx } from "@/lib/cx";
import {
  formatCodeLine,
  formatSummaryLine,
  formatTerms,
  formatWhen,
} from "@/lib/format";
import { useI18n } from "@/lib/i18n/provider";
import {
  ALL_STATUSES,
  type Agreement,
  type AgreementStatus,
} from "@/lib/mock/agreements";

const statusTone: Record<AgreementStatus, Tone> = {
  draft: "brand",
  signing: "warn",
  active: "ok",
  completed: "brand",
  amended: "brand",
  cancelled: "neutral",
  expired: "neutral",
};

type Filter = "all" | AgreementStatus;

/** The searchable, filterable list of agreements (cards on phones, a table on wide screens). */
export function AgreementsExplorer({ agreements }: { agreements: Agreement[] }) {
  const { locale, messages: m } = useI18n();
  const h = m.home;
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const visible = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return agreements.filter((agreement) => {
      if (filter !== "all" && agreement.status !== filter) return false;
      if (!needle) return true;
      return (
        agreement.title.toLocaleLowerCase().includes(needle) ||
        agreement.code.toLocaleLowerCase().includes(needle)
      );
    });
  }, [agreements, query, filter]);

  const filters: Filter[] = ["all", ...ALL_STATUSES];
  const openHref = `/${locale}/soon`;

  return (
    <section
      id="agreements"
      aria-labelledby="agreements-title"
      className="flex scroll-mt-6 flex-col gap-5"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <h2 id="agreements-title" className="text-title font-bold text-ink lg:text-title">
          {h.listTitle}
        </h2>

        <div className="flex flex-col gap-2 lg:w-[366px]">
          <label htmlFor="search" className="text-body font-semibold text-ink lg:sr-only">
            {h.searchLabel}
          </label>
          <input
            id="search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={h.searchPlaceholder}
            autoComplete="off"
            className="min-h-[54px] w-full rounded-control border border-line bg-surface px-4 py-3 text-body text-ink placeholder:text-ink lg:min-h-[48px] lg:placeholder:text-muted"
          />
        </div>
      </div>

      <div role="group" aria-label={h.filtersLabel} className="flex flex-wrap gap-2">
        {filters.map((item) => {
          const active = item === filter;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item)}
              className={cx(
                "flex min-h-12 items-center justify-center rounded-full px-3 text-body font-medium transition-colors lg:min-h-[46px] lg:px-4",
                active
                  ? "bg-brand-700 text-white"
                  : "bg-surface text-muted hover:bg-brand-50",
              )}
            >
              {item === "all" ? h.filterAll : m.status[item]}
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <Card role="status" className="text-body text-muted">
          {h.empty}
        </Card>
      ) : (
        <>
          {/* Phone: cards */}
          <ul className="flex flex-col gap-2 lg:hidden">
            {visible.map((agreement) => (
              <li key={agreement.id}>
                <Card className="flex flex-col gap-3">
                  <Badge tone={statusTone[agreement.status]} className="self-start">
                    {m.status[agreement.status]}
                  </Badge>
                  <p className="text-heading font-semibold text-ink">
                    {agreement.title}
                  </p>
                  <p className="text-body text-muted">
                    {formatSummaryLine(agreement, m)}
                  </p>
                  <ButtonLink href={openHref} variant="secondary">
                    {h.open}
                  </ButtonLink>
                </Card>
              </li>
            ))}
          </ul>

          {/* Wide screens: table */}
          <div className="hidden overflow-hidden rounded-card border border-line bg-surface lg:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="text-body text-muted">
                  <th scope="col" className="w-[40%] px-6 pt-6 pb-4 font-semibold">
                    {h.columns.agreement}
                  </th>
                  <th scope="col" className="w-[17%] px-3 pt-6 pb-4 font-semibold">
                    {h.columns.status}
                  </th>
                  <th scope="col" className="w-[24%] px-3 pt-6 pb-4 font-semibold">
                    {h.columns.terms}
                  </th>
                  <th scope="col" className="px-3 pt-6 pb-4 font-semibold">
                    {h.columns.updated}
                  </th>
                </tr>
              </thead>
              <tbody>
                {visible.map((agreement) => (
                  <tr key={agreement.id} className="border-t border-line">
                    <td className="px-6 py-5">
                      <Link
                        href={openHref}
                        className="text-subhead font-semibold text-brand-700 hover:underline"
                      >
                        {agreement.title}
                      </Link>
                      <p className="text-body text-muted">
                        {formatCodeLine(agreement, m)}
                      </p>
                    </td>
                    <td className="px-3 py-5">
                      <Badge tone={statusTone[agreement.status]}>
                        {m.status[agreement.status]}
                      </Badge>
                    </td>
                    <td className="px-3 py-5 text-body text-ink">
                      {formatTerms(agreement.terms, m)}
                    </td>
                    <td className="px-3 py-5 text-body text-muted">
                      {formatWhen(agreement.updated, m)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
