/**
 * Rwandan mobile numbers (PRD FR-1.1): +250 7X XXX XXXX, MTN or Airtel.
 * MTN uses 078 and 079, Airtel uses 072 and 073.
 */
const RW_MOBILE = /^(?:\+?250|0)?(7[2389]\d{7})$/;

/** Turn what a person typed into +2507XXXXXXXX, or null if it is not valid. */
export function normalizeRwandaPhone(input: string): string | null {
  const compact = input.replace(/[\s\-().]/g, "");
  const match = RW_MOBILE.exec(compact);
  return match ? `+250${match[1]}` : null;
}

/** +250781234567 becomes +250 78 123 4567. */
export function formatRwandaPhone(e164: string): string {
  const match = /^\+250(\d{2})(\d{3})(\d{4})$/.exec(e164);
  return match ? `+250 ${match[1]} ${match[2]} ${match[3]}` : e164;
}
