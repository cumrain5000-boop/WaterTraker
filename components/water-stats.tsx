"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  DAILY_GOAL,
  HISTORY_STORAGE_KEY,
  STORAGE_KEY,
  countCompletedGlasses,
  formatDisplayDate,
  sanitizeHistory,
  sanitizeStoredState,
  type WaterHistory,
} from "@/lib/water-tracker";

type HistoryEntry = {
  date: string;
  count: number;
};

function buildEntries(history: WaterHistory): HistoryEntry[] {
  return Object.entries(history)
    .map(([date, count]) => ({ date, count }))
    .sort((left, right) => right.date.localeCompare(left.date));
}

export function WaterStats() {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    try {
      const rawHistory = window.localStorage.getItem(HISTORY_STORAGE_KEY);
      const history = sanitizeHistory(rawHistory ? JSON.parse(rawHistory) : null);
      const rawState = window.localStorage.getItem(STORAGE_KEY);
      const currentState = sanitizeStoredState(rawState ? JSON.parse(rawState) : null);

      if (currentState) {
        history[currentState.date] = countCompletedGlasses(currentState.glasses);
      }

      setEntries(buildEntries(history));
    } catch {
      setEntries([]);
    } finally {
      setIsReady(true);
    }
  }, []);

  const average =
    entries.length > 0
      ? Math.round((entries.reduce((sum, entry) => sum + entry.count, 0) / entries.length) * 10) / 10
      : 0;

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6">
      <section className="animate-float-in relative w-full max-w-[32rem] overflow-hidden rounded-[2rem] border border-white/80 bg-[var(--card)] p-5 shadow-[var(--shadow)] backdrop-blur-xl sm:p-7">
        <div className="pointer-events-none absolute -left-12 top-10 h-28 w-28 rounded-full bg-[rgba(255,214,231,0.45)] blur-2xl" />
        <div className="pointer-events-none absolute -right-10 bottom-16 h-32 w-32 rounded-full bg-[rgba(207,245,231,0.55)] blur-2xl" />

        <div className="relative rounded-[1.65rem] border border-white/70 bg-[var(--card-strong)] p-5 sm:p-6">
          <div className="space-y-6">
            <header className="space-y-3 text-center">
              <p className="font-[family:var(--font-display)] text-sm uppercase tracking-[0.38em] text-[var(--text-soft)]">
                Статистика воды
              </p>
              <h1 className="font-[family:var(--font-display)] text-4xl text-[var(--text-main)] sm:text-5xl">
                Выпитая вода по дням
              </h1>
              <p className="text-sm leading-6 text-[var(--text-soft)]">
                {entries.length > 0
                  ? `Сохранено дней: ${entries.length}. Среднее значение: ${average} из ${DAILY_GOAL} стаканов.`
                  : "Пока нет сохранённой статистики. Начните отмечать стаканы на главной странице."}
              </p>
            </header>

            {isReady && entries.length > 0 ? (
              <div className="space-y-3">
                {entries.map((entry) => (
                  <article
                    key={entry.date}
                    className="flex items-center justify-between rounded-[1.3rem] border border-white/70 bg-white/70 px-4 py-4 shadow-[0_10px_24px_rgba(164,179,158,0.08)]"
                  >
                    <div>
                      <p className="text-base font-medium text-[var(--text-main)]">
                        {formatDisplayDate(entry.date)}
                      </p>
                      <p className="text-sm text-[var(--text-soft)]">{entry.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-[family:var(--font-display)] text-[var(--mint-strong)]">
                        {entry.count}/{DAILY_GOAL}
                      </p>
                      <p className="text-sm text-[var(--text-soft)]">стаканов</p>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-[1.5rem] border border-dashed border-[var(--stroke)] bg-white/55 px-5 py-8 text-center text-sm leading-6 text-[var(--text-soft)]">
                История появится здесь после того, как вы начнёте отмечать воду по дням.
              </div>
            )}

            <div className="flex justify-center">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full border border-[var(--stroke)] bg-white/75 px-5 py-3 text-sm font-medium text-[var(--text-main)] shadow-[0_10px_24px_rgba(164,179,158,0.12)] transition hover:-translate-y-0.5 hover:bg-white"
              >
                Назад к трекеру
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
