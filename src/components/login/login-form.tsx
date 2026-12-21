"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, Notice } from "@/components/ui/card";
import { TextField } from "@/components/ui/text-field";
import { formatCountdown } from "@/lib/format";
import { fmt } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/provider";

type Step = "phone" | "code";
type ApiError = { error?: string; triesLeft?: number };

/** Phone number first, then the 6-digit code from the SMS. */
export function LoginForm() {
  const { locale, messages } = useI18n();
  const t = messages.login;
  const router = useRouter();

  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [shownPhone, setShownPhone] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [demoCode, setDemoCode] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const codeInput = useRef<HTMLInputElement>(null);

  // Count down to when a new code may be requested.
  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  // Move the cursor into the code field when it appears.
  useEffect(() => {
    if (step === "code") codeInput.current?.focus();
  }, [step]);

  function messageFor({ error: key, triesLeft }: ApiError): string {
    const known = t.errors as Record<string, string>;
    const text = (key && known[key]) || t.errors.unknown;
    return fmt(text, { left: triesLeft ?? 0 });
  }

  async function requestCode() {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/auth/otp/send", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ phone, locale }),
      });
      const data = (await response.json()) as ApiError & {
        phone?: string;
        demoCode?: string;
        resendInSeconds?: number;
      };
      if (!response.ok) {
        setError(messageFor(data));
        return;
      }
      setShownPhone(data.phone ?? phone);
      setDemoCode(data.demoCode ?? null);
      setSecondsLeft(data.resendInSeconds ?? 30);
      setCode("");
      setStep("code");
    } catch {
      setError(t.errors.network);
    } finally {
      setBusy(false);
    }
  }

  async function verifyCode() {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/auth/otp/verify", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ phone, code }),
      });
      if (!response.ok) {
        setError(messageFor((await response.json()) as ApiError));
        setBusy(false);
        return;
      }
      router.replace(`/${locale}/home`);
    } catch {
      setError(t.errors.network);
      setBusy(false);
    }
  }

  function onPhoneSubmit(event: FormEvent) {
    event.preventDefault();
    void requestCode();
  }

  function onCodeSubmit(event: FormEvent) {
    event.preventDefault();
    void verifyCode();
  }

  function changePhone() {
    setStep("phone");
    setCode("");
    setError(null);
    setDemoCode(null);
    setSecondsLeft(0);
  }

  if (step === "phone") {
    return (
      <form onSubmit={onPhoneSubmit} className="flex flex-col gap-5" noValidate>
        <TextField
          id="phone"
          label={t.phoneLabel}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder={t.phonePlaceholder}
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          error={error}
        />
        <Button type="submit" variant="secondary" disabled={busy || !phone.trim()}>
          {busy ? t.sending : t.send}
        </Button>
      </form>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <Card className="flex flex-col gap-3">
        <Badge tone="ok" className="self-start">
          {t.codeSent}
        </Badge>
        <h2 className="text-heading font-semibold text-ink">{t.enterCode}</h2>
        <p className="text-body text-muted">
          {fmt(t.sentTo, { phone: shownPhone })}
        </p>

        {demoCode ? (
          <Notice>
            <p className="text-body">{fmt(t.demo, { code: demoCode })}</p>
          </Notice>
        ) : null}

        <form onSubmit={onCodeSubmit} className="flex flex-col gap-3" noValidate>
          <TextField
            id="code"
            label={t.codeLabel}
            ref={codeInput}
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={code}
            onChange={(event) =>
              setCode(event.target.value.replace(/\D/g, "").slice(0, 6))
            }
            error={error}
            inputClassName="min-h-14 rounded-tile text-heading font-semibold tracking-[8px]"
          />
          <Button type="submit" disabled={busy || code.length !== 6}>
            {busy ? t.verifying : t.verify}
          </Button>
        </form>

        {secondsLeft > 0 ? (
          <p className="text-body text-muted" aria-live="polite">
            {fmt(t.resendIn, { time: formatCountdown(secondsLeft) })}
          </p>
        ) : (
          <Button variant="secondary" onClick={() => void requestCode()} disabled={busy}>
            {t.resend}
          </Button>
        )}
      </Card>

      <Button variant="secondary" onClick={changePhone}>
        {t.changePhone}
      </Button>
    </div>
  );
}
