import "server-only";

/**
 * SMS adapter (PRD: "each external service sits behind its own small adapter").
 *
 * The app talks only to `SmsProvider`. Today the provider is a stand-in that
 * prints the message in the server console. When the business has a Rwandan
 * SMS provider and a registered sender name, we add a real class here and set
 * SMS_PROVIDER in the environment. No screen or API route changes.
 */
export interface SmsProvider {
  send(to: string, body: string): Promise<{ id: string }>;
}

class MockSmsProvider implements SmsProvider {
  async send(to: string, body: string): Promise<{ id: string }> {
    // Keep phone numbers out of logs (PRD: no sensitive data in logs).
    const hidden = `${to.slice(0, 7)}***${to.slice(-3)}`;
    console.info(`[mock-sms] to=${hidden} body="${body}"`);
    return { id: `mock-${Date.now()}` };
  }
}

export function isMockSms(): boolean {
  const provider = process.env.SMS_PROVIDER ?? "mock";
  return provider === "mock";
}

export function getSmsProvider(): SmsProvider {
  if (isMockSms()) return new MockSmsProvider();
  throw new Error(
    `SMS_PROVIDER "${process.env.SMS_PROVIDER}" is not set up yet. Add its adapter in src/lib/adapters/sms.ts.`,
  );
}
