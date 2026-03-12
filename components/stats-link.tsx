import Link from "next/link";

export function StatsLink() {
  return (
    <Link
      href="/stats"
      className="inline-flex items-center justify-center rounded-full border border-[var(--stroke)] bg-white/75 px-5 py-3 text-sm font-medium text-[var(--text-main)] shadow-[0_10px_24px_rgba(164,179,158,0.12)] transition hover:-translate-y-0.5 hover:bg-white"
    >
      Статистика по дням
    </Link>
  );
}
