import { formatAmount } from "./config/plans";
import { fmt } from "./i18n/config";
import type { Messages } from "./i18n/messages";
import type { Agreement, Terms, When } from "./mock/agreements";

/** "2027-07-30" becomes "30 Jul" in the person's language. */
export function formatDate(iso: string, m: Messages): string {
  const [, month, day] = iso.split("-").map(Number);
  return `${day} ${m.common.monthsShort[month - 1]}`;
}

export function formatWhen(when: When, m: Messages): string {
  switch (when.type) {
    case "today":
      return m.common.today;
    case "yesterday":
      return m.common.yesterday;
    case "date":
      return formatDate(when.date, m);
  }
}

export function formatTerms(terms: Terms, m: Messages): string {
  const t = m.home.terms;
  switch (terms.type) {
    case "left":
      return fmt(t.left, { amount: formatAmount(terms.amount) });
    case "perMonth":
      return fmt(t.perMonth, { amount: formatAmount(terms.amount) });
    case "returnBy":
      return fmt(t.returnBy, { date: formatDate(terms.date, m) });
    case "paidInFull":
      return t.paidInFull;
    case "total":
      return fmt(t.total, { amount: formatAmount(terms.amount) });
  }
}

/** The grey line under an agreement's title on small screens. */
export function formatSummaryLine(agreement: Agreement, m: Messages): string {
  const lines = m.home.lines;
  if (agreement.status === "signing" && agreement.parties) {
    return fmt(lines.signed, {
      signed: agreement.parties.signed,
      total: agreement.parties.total,
    });
  }
  if (agreement.status === "draft") {
    return fmt(lines.savedNotSent, {
      when: formatWhen(agreement.updated, m).toLocaleLowerCase(),
    });
  }
  const terms = formatTerms(agreement.terms, m);
  return agreement.dueDate
    ? `${terms} · ${fmt(lines.due, { date: formatDate(agreement.dueDate, m) })}`
    : terms;
}

/** "AG-2026-0042 · Personal loan", or "Draft · Other agreement" before a number exists. */
export function formatCodeLine(agreement: Agreement, m: Messages): string {
  const lead =
    agreement.status === "draft" ? m.status.draft : agreement.code;
  return `${lead} · ${m.kinds[agreement.kind]}`;
}

/** mm:ss for the resend countdown. */
export function formatCountdown(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
