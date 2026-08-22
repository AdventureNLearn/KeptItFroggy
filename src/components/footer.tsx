import { Link } from "@tanstack/react-router";
import type { Locale } from "@/kept/types";

export function Footer({ loc }: { loc: Locale }) {
  return (
    <footer className="mt-16 border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-8 text-sm text-fg-muted sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <p className="max-w-md">
          {loc === "en"
            ? "Kept scores legislators against their own sourced pledges. Atlas desks list every country; scoring starts only after a kit is loaded. A keep rate needs an http(s) URL. No unsourced sentences."
            : "지켰나는 의원을 본인 공약과 대조합니다. 지도는 모든 나라를 올리고, 채점은 키트를 채운 뒤에만 합니다. 지킴률은 http(s) 주소가 필요합니다. 출처 없는 문장은 올리지 않습니다."}{" "}
          <Link to="/method" className="underline underline-offset-4">
            {loc === "en" ? "Method" : "산정 방식"}
          </Link>
          <span className="text-fg-subtle"> · </span>
          <Link to="/map" className="underline underline-offset-4">
            {loc === "en" ? "Map" : "지도"}
          </Link>
          <span className="text-fg-subtle"> · </span>
          <Link to="/compare" className="underline underline-offset-4">
            {loc === "en" ? "Streams" : "공유 흐름"}
          </Link>
          <span className="text-fg-subtle"> · </span>
          <Link to="/coverage" className="underline underline-offset-4">
            {loc === "en" ? "Coverage" : "커버리지"}
          </Link>
          <span className="text-fg-subtle"> · </span>
          <Link to="/ask" className="underline underline-offset-4">
            {loc === "en" ? "Ask" : "묻기"}
          </Link>
          .
        </p>
        <p className="font-display text-fg">{loc === "en" ? "Kept" : "지켰나"}</p>
      </div>
    </footer>
  );
}