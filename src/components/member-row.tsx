import { Link } from "@tanstack/react-router";
import type { CountryKit, Locale, RosterMember } from "@/kept/types";
import { memberName, memberOtherName, t } from "@/kept/format";
import { displayRate } from "@/kept/score";
import { PartyBadge } from "./party-badge";

export function MemberRow({
  kit,
  member,
  loc,
}: {
  kit: CountryKit;
  member: RosterMember;
  loc: Locale;
}) {
  const s = displayRate(kit, member);
  const rate = s.rate;
  const broke = rate != null && rate < 60;
  return (
    <Link
      to="/desk/$id/members/$slug"
      params={{ id: kit.id, slug: member.slug }}
      className="grid grid-cols-1 items-baseline gap-1 border-b border-border py-3 transition-colors duration-150 hover:bg-bg-elevated sm:grid-cols-[minmax(0,1.4fr)_auto_auto] sm:gap-4"
    >
      <span className="min-w-0">
        <span className="block font-medium text-fg">
          {memberName(member, loc)}{" "}
          <span className="font-normal text-fg-muted">{memberOtherName(member, loc)}</span>
        </span>
        <span className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-fg-muted">
          <PartyBadge token={member.partyToken} label={member.partyAbbr} />
          <span>{loc === "en" ? (member.districtEn ?? member.districtNative) : member.districtNative}</span>
          <span className="font-mono text-[10px] tracking-wide text-fg-subtle">{member.termLabel}</span>
          {member.former ? (
            <span className="font-mono text-[10px] tracking-wide text-fg-subtle">
              {loc === "en" ? "former" : "전직"}
            </span>
          ) : null}
        </span>
      </span>
      <span className={`font-mono text-base tabular-nums ${broke ? "text-broke" : "text-fg"}`}>
        {rate == null ? (loc === "en" ? "unscored" : "미채점") : `${rate}%`}
      </span>
      <span className="font-mono text-xs text-fg-muted tabular-nums sm:text-right">
        {s.yes} {t({ native: "찬성", en: "aye" }, loc)} · {s.no}{" "}
        {t({ native: "반대", en: "no" }, loc)} · {s.absent} {t({ native: "불참", en: "absent" }, loc)}
        {s.partyLine != null ? ` · ${s.partyLine}% ${t({ native: "당론 일치", en: "party line" }, loc)}` : ""}
      </span>
    </Link>
  );
}
