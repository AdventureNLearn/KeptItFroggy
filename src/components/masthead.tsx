import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronDown, Moon, Search, Sun } from "lucide-react";
import { useLayoutEffect, useState } from "react";
import { SignedIn, SignedOut, UserButton } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import type { AtlasDesk, Locale } from "@/kept/types";
import { t } from "@/kept/format";
import { nativeLanguageLabel, useLocale } from "@/kept/locale";
import { useTheme } from "@/kept/theme";
import { kitFor } from "@/kept/kits";
import { usePins, MAX_PINS } from "@/kept/pins";

export function Masthead({ desk }: { desk?: AtlasDesk }) {
  const { loc } = useLocale();
  const kit = desk ? kitFor(desk.id) : undefined;
  const { user, isPending } = useCurrentUserState();
  const pins = usePins((s) => s.ids);
  return (
    <header className="border-b border-border bg-bg">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-4 sm:px-6">
        <div className="flex items-start justify-between gap-4">
          <Link to="/" className="group min-w-0">
            <p className="font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              {desk && kit ? t(kit.masthead, loc) : loc === "en" ? "Kept" : "지켰나"}
            </p>
            <p className="mt-0.5 text-xs tracking-wide text-fg-muted">
              {desk
                ? `${t(desk.name, loc)} · ${t(desk.legislature, loc)}`
                : loc === "en"
                  ? "Every legislature. Their words."
                  : "모든 입법부. 그들의 말."}
            </p>
          </Link>
          <div className="flex items-center gap-3 pt-1">
            <LanguageSelect languages={desk?.languages} />
            <ThemeToggle />
            {isPending ? (
              <div className="h-8 w-16 animate-pulse rounded-md bg-border/60" />
            ) : user ? (
              <SignedIn>
                <UserButton />
              </SignedIn>
            ) : (
              <SignedOut>
                <Link to="/login" className="text-sm text-fg-muted underline-offset-4 hover:text-fg hover:underline">
                  {loc === "en" ? "Sign in" : "로그인"}
                </Link>
              </SignedOut>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <Link to="/" className="text-fg-muted underline-offset-4 hover:text-fg hover:underline">
              {loc === "en" ? "Atlas" : "목록"}
            </Link>
            <Link to="/map" className="text-fg-muted underline-offset-4 hover:text-fg hover:underline">
              {loc === "en" ? "Map" : "지도"}
            </Link>
            {desk ? (
              <>
                <Link to="/desk/$id" params={{ id: desk.id }} className="text-fg-muted underline-offset-4 hover:text-fg hover:underline">
                  {loc === "en" ? "Desk" : "책상"}
                </Link>
                {kit && kit.members.length > 0 ? (
                  <>
                    <Link to="/desk/$id/members" params={{ id: desk.id }} className="text-fg-muted underline-offset-4 hover:text-fg hover:underline">
                      {t(kit.memberNoun, loc)}
                    </Link>
                    <Link to="/desk/$id/votes" params={{ id: desk.id }} className="text-fg-muted underline-offset-4 hover:text-fg hover:underline">
                      {loc === "en" ? "Votes" : "표결"}
                    </Link>
                    <Link to="/desk/$id/issues" params={{ id: desk.id }} className="text-fg-muted underline-offset-4 hover:text-fg hover:underline">
                      {loc === "en" ? "Issues" : "쟁점"}
                    </Link>
                    <Link to="/desk/$id/committees" params={{ id: desk.id }} className="text-fg-muted underline-offset-4 hover:text-fg hover:underline">
                      {loc === "en" ? "Committees" : "위원회"}
                    </Link>
                    {kit.ethics ? (
                      <Link to="/desk/$id/ethics" params={{ id: desk.id }} className="text-fg-muted underline-offset-4 hover:text-fg hover:underline">
                        {loc === "en" ? "Ethics" : "윤리"}
                      </Link>
                    ) : null}
                    <Link to="/desk/$id/money" params={{ id: desk.id }} className="text-fg-muted underline-offset-4 hover:text-fg hover:underline">
                      {loc === "en" ? "Money" : "후원"}
                    </Link>
                    {desk.id === "us" ? (
                      <Link to="/desk/$id/contractors" params={{ id: desk.id }} className="text-fg-muted underline-offset-4 hover:text-fg hover:underline">
                        {loc === "en" ? "Contractors" : "계약"}
                      </Link>
                    ) : null}
                    <Link to="/desk/$id/influence" params={{ id: desk.id }} className="text-fg-muted underline-offset-4 hover:text-fg hover:underline">
                      {loc === "en" ? "Influence" : "영향력"}
                    </Link>
                    <Link
                      to="/compare"
                      search={{
                        ids: (pins.includes(desk.id) ? pins : [...pins, desk.id].slice(0, MAX_PINS)).join(","),
                        m: "pipes,names,influence",
                        blocs: "",
                      }}
                      className="text-fg-muted underline-offset-4 hover:text-fg hover:underline"
                    >
                      {loc === "en" ? `Streams${pins.length ? ` (${pins.length})` : ""}` : `공유 흐름${pins.length ? ` (${pins.length})` : ""}`}
                    </Link>
                  </>
                ) : null}
              </>
            ) : null}
            {!desk || !kit?.members.length ? (
              <Link to="/compare" className="text-fg-muted underline-offset-4 hover:text-fg hover:underline">
                {loc === "en" ? `Streams${pins.length ? ` (${pins.length})` : ""}` : `공유 흐름${pins.length ? ` (${pins.length})` : ""}`}
              </Link>
            ) : null}
            <Link to="/coverage" className="text-fg-muted underline-offset-4 hover:text-fg hover:underline">
              {loc === "en" ? "Coverage" : "커버리지"}
            </Link>
            <Link to="/pipeline" className="text-fg-muted underline-offset-4 hover:text-fg hover:underline">
              {loc === "en" ? "Pipeline" : "파이프라인"}
            </Link>
            <Link to="/ask" className="text-fg-muted underline-offset-4 hover:text-fg hover:underline">
              {loc === "en" ? "Ask" : "묻기"}
            </Link>
            <Link to="/method" className="text-fg-muted underline-offset-4 hover:text-fg hover:underline">
              {loc === "en" ? "Method" : "산정 방식"}
            </Link>
          </nav>
          {desk && kit && kit.members.length > 0 ? <DeskSearch id={desk.id} loc={loc} count={kit.members.length} /> : null}
        </div>
      </div>
    </header>
  );
}

function LanguageSelect({ languages }: { languages?: string[] }) {
  const { loc, setLoc } = useLocale();
  const native = nativeLanguageLabel(languages);
  return (
    <label className="relative inline-flex">
      <span className="sr-only">Language</span>
      <select
        value={loc}
        onChange={(e) => setLoc(e.target.value as Locale)}
        aria-label="Language"
        className="h-10 min-w-28 cursor-pointer appearance-none rounded-md border border-border bg-bg-elevated py-0 pr-8 pl-3 text-sm text-fg outline-none focus:border-border-strong"
      >
        <option value="en">English</option>
        <option value="native">{native}</option>
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-2 size-3.5 -translate-y-1/2 text-fg-subtle" aria-hidden />
    </label>
  );
}

function ThemeToggle() {
  const { loc } = useLocale();
  const theme = useTheme((s) => s.theme);
  const toggleTheme = useTheme((s) => s.toggleTheme);
  const [mounted, setMounted] = useState(false);
  useLayoutEffect(() => {
    setMounted(true);
  }, []);
  const dark = mounted && theme === "dark";
  const label = dark
    ? loc === "en"
      ? "Switch to light mode"
      : "밝은 화면"
    : loc === "en"
      ? "Switch to dark mode"
      : "어두운 화면";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={dark}
      title={label}
      className="grid h-10 w-10 place-items-center rounded-md border border-border bg-bg-elevated text-fg outline-none hover:border-border-strong focus:border-border-strong"
    >
      {dark ? <Sun className="size-4" strokeWidth={1.75} aria-hidden /> : <Moon className="size-4" strokeWidth={1.75} aria-hidden />}
    </button>
  );
}

function DeskSearch({ id, loc, count }: { id: string; loc: "native" | "en"; count: number }) {
  const [q, setQ] = useState("");
  const nav = useNavigate();
  return (
    <form
      className="relative w-full sm:max-w-xs"
      onSubmit={(e) => {
        e.preventDefault();
        void nav({ to: "/desk/$id/members", params: { id }, search: { q } });
      }}
    >
      <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-fg-subtle" aria-hidden />
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={loc === "en" ? `Search ${count}` : `${count}명 검색`}
        className="h-10 w-full rounded-md border border-border bg-bg-elevated pr-3 pl-8 text-sm text-fg outline-none placeholder:text-fg-subtle focus:border-border-strong"
      />
    </form>
  );
}

export function PinBar() {
  const { loc } = useLocale();
  const ids = usePins((s) => s.ids);
  const clear = usePins((s) => s.clear);
  if (!ids.length) return null;
  return (
    <div className="sticky top-0 z-20 border-b border-border bg-bg-elevated/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-sm sm:px-6">
        <p className="text-fg">
          {loc === "en"
            ? `${ids.length}/${MAX_PINS} desks pinned`
            : `책상 ${ids.length}/${MAX_PINS} 고정`}
          <span className="ml-2 font-mono text-xs uppercase tracking-wide text-fg-subtle">{ids.join(" · ")}</span>
        </p>
        <span className="flex gap-3">
          <Link to="/compare" search={{ ids: ids.join(","), m: "pipes,names,influence", blocs: "" }} className="underline underline-offset-4">
            {loc === "en" ? "Streams" : "공유 흐름"}
          </Link>
          <button type="button" onClick={clear} className="text-fg-muted underline-offset-4 hover:text-fg hover:underline">
            {loc === "en" ? "Clear" : "해제"}
          </button>
        </span>
      </div>
    </div>
  );
}
