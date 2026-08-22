import { Link } from "@tanstack/react-router";
import { Masthead } from "@/components/masthead";
import { Footer } from "@/components/footer";
import { useLocale } from "@/kept/locale";

export function DeskNotFound({ id }: { id?: string }) {
  const { loc } = useLocale();
  return (
    <>
      <Masthead />
      <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <p className="font-mono text-[11px] tracking-wide text-fg-subtle">404</p>
        <h1 className="mt-2 font-display text-3xl font-semibold">
          {loc === "en" ? "No such desk." : "그런 책상은 없습니다."}
        </h1>
        <p className="mt-3 max-w-lg text-fg-muted">
          {id ? (
            loc === "en" ? (
              <>
                <span className="font-mono">{id}</span> is not in the atlas.
              </>
            ) : (
              <>
                <span className="font-mono">{id}</span>는 지도에 없습니다.
              </>
            )
          ) : loc === "en" ? (
            "That page is not on this desk."
          ) : (
            "그 면은 이 책상에 없습니다."
          )}
        </p>
        <p className="mt-6">
          <Link to="/" className="underline underline-offset-4">
            {loc === "en" ? "Back to the atlas" : "지도로"}
          </Link>
        </p>
      </main>
      <Footer loc={loc} />
    </>
  );
}