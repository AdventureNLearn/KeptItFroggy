import { useRouterState } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useState } from "react";
import { BOT_NAME } from "@/kept/frog";
import { AskGrok } from "./ask-grok";
import { FrogMark } from "./frog-mark";

export function FrogDock() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  if (pathname === "/ask" || pathname === "/login") return null;

  return (
    <div className="pointer-events-none fixed right-3 bottom-3 z-40 flex flex-col items-end gap-2 sm:right-5 sm:bottom-5">
      {open ? (
        <div className="pointer-events-auto flex h-[min(72vh,640px)] w-[min(100vw-1.5rem,400px)] flex-col overflow-hidden rounded-lg border border-border bg-bg shadow-lg">
          <div className="flex justify-end border-b border-border bg-bg-elevated px-2 py-1">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid size-10 place-items-center rounded-md text-fg-muted hover:text-fg"
              aria-label="Close chat"
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>
          <div className="min-h-0 flex-1">
            <AskGrok variant="dock" id="us" />
          </div>
        </div>
      ) : null}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="pointer-events-auto grid size-12 place-items-center rounded-full bg-kept text-fg-invert shadow-md outline-none hover:opacity-95 focus:ring-2 focus:ring-kept"
        aria-label={open ? "Close PEPEous MAXXimus" : `Open ${BOT_NAME}`}
        aria-pressed={open}
      >
        {open ? <X className="size-5" aria-hidden /> : <FrogMark className="size-8" />}
      </button>
    </div>
  );
}
