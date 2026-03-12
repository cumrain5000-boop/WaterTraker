"use client";

import { useEffect, useState } from "react";
import { CompletionMessage } from "@/components/completion-message";
import { GlassGrid } from "@/components/glass-grid";
import { ProgressText } from "@/components/progress-text";
import { StatsLink } from "@/components/stats-link";
import {
  createInitialState,
  DAILY_GOAL,
  HISTORY_STORAGE_KEY,
  countCompletedGlasses,
  getTodayDate,
  getTodayDisplayDate,
  sanitizeHistory,
  sanitizeStoredState,
  STORAGE_KEY,
  syncStateToToday,
  toggleGlassInState,
  upsertHistoryEntry,
  type WaterTrackerState,
} from "@/lib/water-tracker";

export function WaterTracker() {
  const [state, setState] = useState<WaterTrackerState>(() => createInitialState());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const rawValue = window.localStorage.getItem(STORAGE_KEY);
      const parsedValue = rawValue ? JSON.parse(rawValue) : null;
      const restoredState = sanitizeStoredState(parsedValue);
      const rawHistory = window.localStorage.getItem(HISTORY_STORAGE_KEY);
      const parsedHistory = rawHistory ? JSON.parse(rawHistory) : null;
      let history = sanitizeHistory(parsedHistory);

      if (restoredState) {
        history = upsertHistoryEntry(history, restoredState);
      }

      const nextState = syncStateToToday(restoredState ?? createInitialState());

      setState(nextState);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
      window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(upsertHistoryEntry(history, nextState)));
    } catch {
      const fallbackState = createInitialState();
      setState(fallbackState);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fallbackState));
      window.localStorage.setItem(
        HISTORY_STORAGE_KEY,
        JSON.stringify({
          [fallbackState.date]: 0,
        }),
      );
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (!ready) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    try {
      const rawHistory = window.localStorage.getItem(HISTORY_STORAGE_KEY);
      const parsedHistory = rawHistory ? JSON.parse(rawHistory) : null;
      const history = sanitizeHistory(parsedHistory);
      const nextHistory = upsertHistoryEntry(history, state);

      window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(nextHistory));
    } catch {
      window.localStorage.setItem(
        HISTORY_STORAGE_KEY,
        JSON.stringify({
          [state.date]: countCompletedGlasses(state.glasses),
        }),
      );
    }
  }, [ready, state]);

  useEffect(() => {
    if (!ready) {
      return;
    }

    function syncWithCurrentDay() {
      setState((currentState) => syncStateToToday(currentState));
    }

    function scheduleMidnightReset() {
      const now = new Date();
      const nextMidnight = new Date(now);
      nextMidnight.setHours(24, 0, 0, 0);

      return window.setTimeout(() => {
        syncWithCurrentDay();
      }, nextMidnight.getTime() - now.getTime() + 50);
    }

    const timeoutId = scheduleMidnightReset();
    window.addEventListener("focus", syncWithCurrentDay);
    document.addEventListener("visibilitychange", syncWithCurrentDay);

    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener("focus", syncWithCurrentDay);
      document.removeEventListener("visibilitychange", syncWithCurrentDay);
    };
  }, [ready, state.date]);

  const count = state.glasses.filter(Boolean).length;
  const todayLabel = getTodayDisplayDate();
  const progressLabel = `Сегодня: ${count} / ${DAILY_GOAL} стаканов`;
  const subtitle =
    count === DAILY_GOAL
      ? "Вы достигли дневной нормы. После полуночи прогресс сбросится автоматически."
      : "Нажимайте на стакан после каждого приёма воды. Прогресс сохраняется локально на этом устройстве.";

  function toggleGlass(index: number) {
    setState((currentState) => {
      const currentDate = getTodayDate();
      const syncedState = syncStateToToday(currentState, currentDate);

      return toggleGlassInState(syncedState, index);
    });
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6">
      <section className="animate-float-in relative w-full max-w-[27rem] overflow-hidden rounded-[2rem] border border-white/80 bg-[var(--card)] p-5 shadow-[var(--shadow)] backdrop-blur-xl sm:p-7">
        <div className="pointer-events-none absolute -left-12 top-10 h-28 w-28 rounded-full bg-[rgba(255,214,231,0.45)] blur-2xl" />
        <div className="pointer-events-none absolute -right-10 bottom-16 h-32 w-32 rounded-full bg-[rgba(207,245,231,0.55)] blur-2xl" />

        <div className="relative rounded-[1.65rem] border border-white/70 bg-[var(--card-strong)] p-5 sm:p-6">
          <div className="space-y-6">
            <header className="space-y-4 text-center">
              <p className="font-[family:var(--font-display)] text-sm uppercase tracking-[0.38em] text-[var(--text-soft)]">
                Трекер воды
              </p>
              <p className="text-sm capitalize text-[var(--text-soft)]">{todayLabel}</p>
              <ProgressText count={count} total={DAILY_GOAL} />
              <p className="rounded-full border border-[var(--stroke)] bg-white/60 px-4 py-2 text-sm text-[var(--text-soft)]">
                {progressLabel}
              </p>
            </header>

            <GlassGrid glasses={state.glasses} onToggle={toggleGlass} />

            {count === DAILY_GOAL ? <CompletionMessage /> : null}

            <p className="text-center text-sm leading-6 text-[var(--text-soft)]">{subtitle}</p>

            <div className="flex justify-center">
              <StatsLink />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
