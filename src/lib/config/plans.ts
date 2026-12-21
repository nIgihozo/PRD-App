/**
 * Plans and prices.
 *
 * These are the starting numbers from the approved plan. In Slice 3 they move
 * into database tables that an admin can edit without a new release
 * (PRD FR-10.2). Nothing else in the app hard-codes a price.
 */
export const PRICING = {
  currency: "RWF",
  /** Sealed contracts every phone number gets for free (PRD FR-10.1). */
  freeSealedContracts: 3,
  perContract: { loan: 1000, amendment: 500 },
} as const;

export type PlanId = "free" | "payg" | "pro" | "organization";

/** Format an amount with thousands separators, the same on server and client. */
export function formatAmount(value: number): string {
  return value.toLocaleString("en-US");
}
