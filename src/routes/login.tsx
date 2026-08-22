import { createFileRoute, Link } from "@tanstack/react-router";
import { GROK_PROVIDERS, authEnabled, signIn } from "@/lib/auth/client";
import { Footer } from "@/components/footer";
import { Masthead } from "@/components/masthead";
import { useLocale } from "@/kept/locale";

export const Route = createFileRoute("/login")({ component: Login });

function Login() {
  const { loc } = useLocale();
  return (
    <>
      <Masthead />
      <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <p className="font-mono text-[11px] tracking-wide text-fg-subtle">
          {loc === "en" ? "Account" : "계정"}
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold">
          {loc === "en" ? "Sign in" : "로그인"}
        </h1>
        <p className="mt-3 max-w-md text-sm text-fg-muted">
          {loc === "en"
            ? "The desk is public. Sign in to keep pins across devices later. We do not invent a demo user."
            : "책상은 공개입니다. 나중에 기기 사이에 고정을 남기려면 로그인하세요. 데모 사용자를 만들지 않습니다."}
        </p>
        <div className="mt-8 max-w-sm space-y-3">
          {authEnabled ? (
            GROK_PROVIDERS.map((p) => (
              <button
                key={p.providerId}
                type="button"
                onClick={() => signIn(p.providerId, { callbackURL: "/" })}
                className="flex h-12 w-full items-center justify-center rounded-md border border-border bg-bg-elevated text-sm font-medium hover:border-border-strong"
              >
                {loc === "en" ? `Continue with ${p.label}` : `${p.label}로 계속`}
              </button>
            ))
          ) : (
            <p className="text-sm text-fg-muted">{loc === "en" ? "Sign-in is disabled." : "로그인이 꺼져 있습니다."}</p>
          )}
        </div>
        <p className="mt-8 text-sm">
          <Link to="/" className="underline underline-offset-4">
            {loc === "en" ? "Back to the atlas" : "지도로"}
          </Link>
        </p>
      </main>
      <Footer loc={loc} />
    </>
  );
}