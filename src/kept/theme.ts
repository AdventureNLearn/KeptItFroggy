import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "light" | "dark";

const STORAGE = "kept-theme";
const DARK_INK = "#141210";
const LIGHT_PAPER = "#f3eee4";

function readStored(): Theme {
  if (typeof window === "undefined") return "light";
  try {
    const raw = localStorage.getItem(STORAGE);
    const theme = raw ? JSON.parse(raw)?.state?.theme : null;
    if (theme === "dark" || theme === "light") return theme;
  } catch {
    /* ignore */
  }
  return "light";
}

export function applyTheme(theme: Theme) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.style.colorScheme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? DARK_INK : LIGHT_PAPER);
}

type ThemeState = { theme: Theme; toggleTheme: () => void };

export const useTheme = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: readStored(),
      toggleTheme: () => {
        const next: Theme = get().theme === "dark" ? "light" : "dark";
        applyTheme(next);
        set({ theme: next });
      },
    }),
    { name: STORAGE, onRehydrateStorage: () => (state) => { if (state) applyTheme(state.theme); } },
  ),
);
