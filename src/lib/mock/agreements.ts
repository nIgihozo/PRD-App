/**
 * Sample agreements for the demo. Slice 2 replaces this with real data from
 * the database. The shape already matches what the screens need.
 */
export type AgreementStatus =
  | "draft"
  | "signing"
  | "active"
  | "completed"
  | "amended"
  | "cancelled"
  | "expired";

export type AgreementKind = "loan" | "general" | "other";

export type Terms =
  | { type: "left"; amount: number }
  | { type: "perMonth"; amount: number }
  | { type: "returnBy"; date: string } // ISO date
  | { type: "paidInFull" }
  | { type: "total"; amount: number };

export type When = { type: "today" } | { type: "yesterday" } | { type: "date"; date: string };

export type Agreement = {
  id: string;
  code: string;
  title: string;
  kind: AgreementKind;
  status: AgreementStatus;
  terms: Terms;
  updated: When;
  dueDate?: string; // ISO date
  parties?: { signed: number; total: number };
};

export const ALL_STATUSES: AgreementStatus[] = [
  "draft",
  "signing",
  "active",
  "completed",
  "amended",
  "cancelled",
  "expired",
];

export const sampleAgreements: Agreement[] = [
  {
    id: "ag-0042",
    code: "AG-2026-0042",
    title: "Loan to Jean",
    kind: "loan",
    status: "active",
    terms: { type: "left", amount: 150000 },
    updated: { type: "today" },
    dueDate: "2027-07-30",
  },
  {
    id: "ag-0048",
    code: "AG-2026-0048",
    title: "Shop rental contract",
    kind: "general",
    status: "signing",
    terms: { type: "perMonth", amount: 80000 },
    updated: { type: "today" },
    parties: { signed: 1, total: 2 },
  },
  {
    id: "ag-0050",
    code: "AG-2026-0050",
    title: "Equipment agreement",
    kind: "other",
    status: "draft",
    terms: { type: "returnBy", date: "2027-08-15" },
    updated: { type: "yesterday" },
  },
  {
    id: "ag-0034",
    code: "AG-2026-0034",
    title: "Catering services",
    kind: "general",
    status: "completed",
    terms: { type: "paidInFull" },
    updated: { type: "date", date: "2026-06-28" },
  },
  {
    id: "ag-0031",
    code: "AG-2026-0031",
    title: "House repair contract",
    kind: "general",
    status: "amended",
    terms: { type: "total", amount: 120000 },
    updated: { type: "date", date: "2026-06-24" },
  },
];

/** How many of the free sealed contracts this person has used (demo value). */
export const demoUsage = { used: 1 };
