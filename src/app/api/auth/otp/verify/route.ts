import { normalizeRwandaPhone } from "@/lib/phone";
import { checkOtp } from "@/lib/server/otp";
import { createSession } from "@/lib/server/session";

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ error: "unknown" }, { status: 415 });
  }

  const body = (await request.json().catch(() => null)) as {
    phone?: unknown;
    code?: unknown;
  } | null;

  const phone =
    typeof body?.phone === "string" ? normalizeRwandaPhone(body.phone) : null;
  const code = typeof body?.code === "string" ? body.code.trim() : "";
  if (!phone) return Response.json({ error: "invalid_phone" }, { status: 400 });
  if (!/^\d{6}$/.test(code)) {
    return Response.json({ error: "wrong_code", triesLeft: 3 }, { status: 400 });
  }

  const result = checkOtp(phone, code);
  switch (result.status) {
    case "ok":
      await createSession(phone);
      return Response.json({ ok: true });
    case "wrong":
      return Response.json(
        { error: "wrong_code", triesLeft: result.triesLeft },
        { status: 400 },
      );
    case "expired":
      return Response.json({ error: "expired" }, { status: 400 });
    case "locked":
      return Response.json({ error: "locked" }, { status: 429 });
  }
}
