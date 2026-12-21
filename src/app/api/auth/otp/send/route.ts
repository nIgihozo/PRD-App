import { getSmsProvider, isMockSms } from "@/lib/adapters/sms";
import { defaultLocale, fmt, hasLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { formatRwandaPhone, normalizeRwandaPhone } from "@/lib/phone";
import { issueOtp, RESEND_AFTER_SECONDS } from "@/lib/server/otp";

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ error: "unknown" }, { status: 415 });
  }

  const body = (await request.json().catch(() => null)) as {
    phone?: unknown;
    locale?: unknown;
  } | null;

  const phone =
    typeof body?.phone === "string" ? normalizeRwandaPhone(body.phone) : null;
  if (!phone) return Response.json({ error: "invalid_phone" }, { status: 400 });

  const locale =
    typeof body?.locale === "string" && hasLocale(body.locale)
      ? body.locale
      : defaultLocale;

  const result = issueOtp(phone);
  if (!result.ok) {
    return Response.json({ error: result.reason }, { status: 429 });
  }

  const text = fmt(getMessages(locale).sms.otp, { code: result.code });
  await getSmsProvider().send(phone, text);

  return Response.json({
    ok: true,
    phone: formatRwandaPhone(phone),
    resendInSeconds: RESEND_AFTER_SECONDS,
    // Only in demo mode 
    demoCode: isMockSms() ? result.code : undefined,
  });
}
