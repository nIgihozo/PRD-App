import type { Locale } from "../config";
import { en, type Messages } from "./en";
import { fr } from "./fr";
import { rw } from "./rw";

const all: Record<Locale, Messages> = { en, rw, fr };

export function getMessages(locale: Locale): Messages {
  return all[locale];
}

export type { Messages };
