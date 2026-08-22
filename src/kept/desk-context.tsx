import { createContext, useContext } from "react";
import type { AtlasDesk, CountryKit } from "./types";

export type DeskCtx = { desk: AtlasDesk; kit: CountryKit };

const Ctx = createContext<DeskCtx | null>(null);

export const DeskProvider = Ctx.Provider;

export function useDesk(): DeskCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error("useDesk must be used under a desk layout");
  return v;
}