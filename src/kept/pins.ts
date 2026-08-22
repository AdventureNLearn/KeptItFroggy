import { create } from "zustand";
import { persist } from "zustand/middleware";

const MAX = 8;

type PinsState = {
  ids: string[];
  toggle: (id: string) => void;
  clear: () => void;
  set: (ids: string[]) => void;
};

export const usePins = create<PinsState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) => {
        const cur = get().ids;
        if (cur.includes(id)) set({ ids: cur.filter((x) => x !== id) });
        else if (cur.length < MAX) set({ ids: [...cur, id] });
      },
      clear: () => set({ ids: [] }),
      set: (ids) => set({ ids: ids.slice(0, MAX) }),
    }),
    { name: "kept-pins" },
  ),
);

export const MAX_PINS = MAX;
