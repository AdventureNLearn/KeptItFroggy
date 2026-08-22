import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Locale } from "./types";

type LocState = { loc: Locale; setLoc: (loc: Locale) => void };

const enLang =
  typeof Intl !== "undefined" && "DisplayNames" in Intl
    ? new Intl.DisplayNames(["en"], { type: "language" })
    : null;

/** English label for a desk's native language. Atlas pages (no desk) say Native. */
export function nativeLanguageLabel(codes?: string[]): string {
  const code = codes?.find((c) => c !== "en") ?? codes?.[0];
  if (!code || code === "en") return "Native";
  try {
    const name = enLang?.of(code);
    if (name && name !== code) return name;
  } catch {
    /* unknown ISO */
  }
  return "Native";
}

export const useLocale = create<LocState>()(
  persist(
    (set) => ({
      loc: "en",
      setLoc: (loc) => set({ loc }),
    }),
    { name: "kept-locale-v2" },
  ),
);
