import { partyClass } from "@/kept/ui";

export function PartyBadge({ token, label }: { token: string; label: string }) {
  return (
    <span className={`inline-flex items-center rounded-sm border px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wide ${partyClass(token)}`}>
      {label}
    </span>
  );
}
