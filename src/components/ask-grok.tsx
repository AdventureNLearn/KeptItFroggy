import { Link } from "@tanstack/react-router";
import { Loader2, Send, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { askKept, type ChatTurn } from "@/kept/ask";
import { BOT_NAME, BOT_TITLE, FROG_ROSTER, NET_NAME, scrubFrogNames } from "@/kept/frog";
import { useLocale } from "@/kept/locale";
import { FrogMark } from "./frog-mark";

type Msg = ChatTurn & { citations?: string[]; err?: boolean };

const SUGGEST: { q: string; desk?: string }[] = [
  { q: "How do I help complete the data packages? Start with the biggest holes. This is global, not just US." },
  { q: "How do intel-oversight, FOIA clocks, and hearing archives fit the US pack without inventing a clearance?" },
  { q: "Cross-border PAC names in Streams — which desks actually have a finance harvest?" },
  { q: "Kenya, Ghana, Egypt — roster-only. What's the honest next file and which public desk?" },
  { q: "Walk a volunteer through filling Brazil's votes without inventing a whip." },
  { q: "Multi-session pledge consistency vs bill sponsorship — what's sourced, what's a hole?" },
];

function FrogText({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s)>\]]+)/g);
  return (
    <p className="whitespace-pre-wrap text-sm leading-relaxed text-fg">
      {parts.map((p, i) =>
        /^https?:\/\//.test(p) ? (
          <a key={i} href={p} target="_blank" rel="noreferrer" className="break-all underline underline-offset-4">
            {p}
          </a>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </p>
  );
}

export function AskGrok({
  id,
  variant = "embed",
}: {
  id?: string;
  variant?: "embed" | "page" | "dock";
}) {
  const { loc } = useLocale();
  const en = loc === "en";
  const [deskId, setDeskId] = useState(id ?? "us");
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: "assistant",
      content: en
        ? `${BOT_NAME} on ${NET_NAME}. ${BOT_TITLE} for a global harvest — 28 desks. Ask how to complete a country's pack. Filed names print. Investigator names stay as pond callsigns. I do not fill holes with vibes.`
        : `${BOT_NAME} · ${NET_NAME}. 원부가 붙인 이름만 올립니다. 취재원 실명은 연못 호출부호입니다. 구멍을 감으로 메우지 않습니다.`,
    },
  ]);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (id) setDeskId(id);
  }, [id]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  async function send(text: string) {
    const prompt = scrubFrogNames(text.trim());
    if (!prompt || busy) return;
    const history: ChatTurn[] = msgs.filter((m) => !m.err).map(({ role, content }) => ({ role, content }));
    setQ("");
    setMsgs((m) => [...m, { role: "user", content: prompt }]);
    setBusy(true);
    let res: Awaited<ReturnType<typeof askKept>>;
    try {
      res = await askKept({ data: { id: deskId, prompt, history } });
    } catch {
      res = { ok: false as const, error: "throw" };
    }
    setBusy(false);
    if (!res.ok) {
      const err =
        res.error === "unavailable"
          ? en
            ? "The pond is dark — AI is not on this desk right now."
            : "지금은 물을 수 없습니다."
          : res.error === "timeout"
            ? en
              ? "The wire timed out. Ask a smaller question."
              : "시간이 초과되었습니다."
            : en
              ? "The wire failed. Try once more, or ask a smaller question."
              : "전송에 실패했습니다.";
      setMsgs((m) => [...m, { role: "assistant", content: err, err: true }]);
      return;
    }
    setMsgs((m) => [...m, { role: "assistant", content: res.text, citations: res.citations }]);
  }

  const box =
    variant === "page"
      ? "flex min-h-[70vh] min-w-0 max-w-full flex-col rounded-lg border border-border bg-bg-elevated"
      : variant === "dock"
        ? "flex h-full min-h-0 min-w-0 flex-col bg-bg-elevated"
        : "flex h-[32rem] min-w-0 max-w-full flex-col rounded-lg border border-border bg-bg-elevated";

  return (
    <div className={box}>
      <header className="flex min-w-0 items-start gap-3 border-b border-border px-4 py-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-md bg-kept text-fg-invert">
          <FrogMark className="size-7" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-lg font-semibold leading-tight">{BOT_NAME}</p>
          <p className="font-mono text-[11px] tracking-wide text-fg-subtle uppercase break-words">
            {BOT_TITLE} · {NET_NAME}
          </p>
        </div>
        {variant !== "embed" || !id ? (
          <label className="shrink-0">
            <span className="sr-only">Desk</span>
            <select
              value={deskId}
              onChange={(e) => setDeskId(e.target.value)}
              className="h-10 rounded-md border border-border bg-bg px-2 text-sm text-fg outline-none focus:border-border-strong"
            >
              {["us", "ca", "mx", "br", "ar", "gb", "kr"].map((d) => (
                <option key={d} value={d}>
                  {d.toUpperCase()}
                </option>
              ))}
            </select>
          </label>
        ) : null}
      </header>

      <div ref={scroller} className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {msgs.map((m, i) => (
          <div key={i} className={m.role === "user" ? "ml-8" : "mr-4"}>
            {m.role === "assistant" ? (
              <p className="mb-1 font-mono text-[11px] tracking-wide text-kept uppercase">{BOT_NAME}</p>
            ) : null}
            <div
              className={
                m.role === "user"
                  ? "rounded-md bg-bg-ink px-3 py-2 text-sm text-fg-invert"
                  : m.err
                    ? "rounded-md border border-broke/40 bg-bg px-3 py-2"
                    : "rounded-md border border-border bg-bg px-3 py-2"
              }
            >
              {m.role === "user" ? <p className="text-sm leading-relaxed">{m.content}</p> : <FrogText text={m.content} />}
            </div>
            {m.citations?.length ? (
              <ul className="mt-1.5 space-y-0.5 pl-1">
                {m.citations.map((c) => (
                  <li key={c} className="font-mono text-[11px] text-fg-subtle">
                    <a href={c} target="_blank" rel="noreferrer" className="break-all underline-offset-2 hover:text-fg hover:underline">
                      {c}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
        {busy ? (
          <p className="flex items-center gap-2 font-mono text-[11px] tracking-wide text-fg-subtle uppercase">
            <Loader2 className="size-3.5 animate-spin" aria-hidden />
            {en ? "Pulling the register…" : "원부를 여는 중…"}
          </p>
        ) : null}
      </div>

      {msgs.length < 3 ? (
        <div className="flex min-w-0 flex-wrap gap-1.5 border-t border-border px-4 py-2">
          {SUGGEST.slice(0, variant === "dock" ? 3 : 5).map((s) => (
              <button
                key={s.q}
                type="button"
                onClick={() => void send(s.q)}
                className="h-auto max-w-full rounded-md border border-border px-2.5 py-1.5 text-left text-xs break-words text-fg-muted hover:border-border-strong hover:text-fg"
              >
                {s.q}
              </button>
            ))}
        </div>
      ) : null}

      <form
        className="flex min-w-0 gap-2 border-t border-border p-3"
        onSubmit={(e) => {
          e.preventDefault();
          void send(q);
        }}
      >
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={en ? "Ask the pond — packs, holes, money." : "패키지·구멍·후원을 물으세요."}
          className="h-11 min-w-0 flex-1 rounded-md border border-border bg-bg px-3 text-sm text-fg outline-none placeholder:text-fg-subtle focus:border-border-strong"
        />
        <button
          type="submit"
          disabled={busy || !q.trim()}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-bg-ink text-fg-invert disabled:opacity-50"
          aria-label={en ? "Send" : "보내기"}
        >
          <Send className="size-4" aria-hidden />
        </button>
        {msgs.length > 1 ? (
          <button
            type="button"
            onClick={() =>
              setMsgs([
                {
                  role: "assistant",
                  content: en
                    ? `${BOT_NAME} cleared the pad. Still on ${NET_NAME}.`
                    : `${BOT_NAME} · 대화를 지웠습니다.`,
                },
              ])
            }
            className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-border text-fg-muted hover:text-fg"
            aria-label={en ? "Clear" : "지우기"}
          >
            <Trash2 className="size-4" aria-hidden />
          </button>
        ) : null}
      </form>
    </div>
  );
}

export function FrogProtocol() {
  const { loc } = useLocale();
  const en = loc === "en";
  return (
    <aside className="min-w-0 max-w-full rounded-lg border border-border bg-bg-elevated p-4 sm:p-5">
      <p className="font-mono text-[11px] tracking-wide text-fg-subtle uppercase">{NET_NAME} · GOYNET protocol</p>
      <h2 className="mt-1 font-display text-xl font-semibold">{en ? "Pond callsigns, not bylines" : "호출부호, 실명 아님"}</h2>
      <p className="mt-2 text-sm text-fg-muted">
        {en
          ? "We took the methods. We do not take credit, and we do not print investigator legal names in this chat. Filed entities keep their names. Personality-as-source gets a frog."
          : "방법은 가져왔습니다. 공로는 가져가지 않고, 취재원 실명은 올리지 않습니다. 원부 단체 이름은 그대로입니다."}
      </p>
      <ul className="mt-4 divide-y divide-border border-y border-border">
        {FROG_ROSTER.map((r) => (
          <li key={r.frog} className="py-3">
            <p className="font-medium">{r.frog}</p>
            <p className="mt-0.5 text-sm text-fg-muted">{r.method}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-fg-muted">
        {en
          ? "High-signal independent reporting is a lead — including threads the mainstream desk sits on. It is not Evidence until a filing, docket, or clerk agrees. Slop merchants stay off the pad."
          : "고신호 독립 취재는 실마리입니다. 원부·사건기록·서기가 동의하기 전에는 증거가 아닙니다."}{" "}
        <Link to="/method" className="underline underline-offset-4">
          {en ? "Method" : "산정 방식"}
        </Link>
        .
      </p>
    </aside>
  );
}
