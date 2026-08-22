import { createFileRoute } from "@tanstack/react-router";
import { AskGrok, FrogProtocol } from "@/components/ask-grok";
import { Footer } from "@/components/footer";
import { Masthead } from "@/components/masthead";
import { BOT_NAME, BOT_TITLE, NET_NAME } from "@/kept/frog";
import { useLocale } from "@/kept/locale";

export const Route = createFileRoute("/ask")({ component: AskPage });

function AskPage() {
  const { loc } = useLocale();
  const en = loc === "en";
  return (
    <>
      <Masthead />
      <main className="mx-auto max-w-5xl min-w-0 px-4 py-10 sm:px-6">
        <p className="font-mono text-[11px] tracking-wide text-fg-subtle uppercase">
          {NET_NAME} · GOYNET · {BOT_TITLE}
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{BOT_NAME}</h1>
        <p className="mt-3 max-w-2xl text-base text-fg-muted">
          {en
            ? "Official Citizen Accountability Bot for this atlas. 28 country packs — a global harvest. Ask how to fill a desk without inventing a name. Answers from the harvest plus high-signal independent reporting as a lead. Investigator legal names stay off the pad. Pond callsigns only."
            : "이 지도의 공인 시민 책임 봇입니다. 수확 원부와 고신호 독립 취재를 실마리로 답합니다. 취재원 실명은 올리지 않습니다."}
        </p>
        <div className="mt-8 grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <AskGrok variant="page" id="us" />
          <FrogProtocol />
        </div>
      </main>
      <Footer loc={loc} />
    </>
  );
}
