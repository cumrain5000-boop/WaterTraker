export const DAILY_GOAL = 8;
export const STORAGE_KEY = "water-tracker-state";
export const HISTORY_STORAGE_KEY = "water-tracker-history";

export type WaterTrackerState = {
  date: string;
  glasses: boolean[];
};

export type WaterHistory = Record<string, number>;

export function getTodayDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = `${now.getMonth() + 1}`.padStart(2, "0");
  const day = `${now.getDate()}`.padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function createEmptyGlasses(): boolean[] {
  return Array.from({ length: DAILY_GOAL }, () => false);
}

export function createInitialState(date = getTodayDate()): WaterTrackerState {
  return {
    date,
    glasses: createEmptyGlasses(),
  };
}

export function countCompletedGlasses(glasses: boolean[]): number {
  return glasses.filter(Boolean).length;
}

export function sanitizeStoredState(value: unknown): WaterTrackerState | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const candidate = value as Partial<WaterTrackerState>;

  if (typeof candidate.date !== "string" || !Array.isArray(candidate.glasses)) {
    return null;
  }

  const glasses = candidate.glasses.slice(0, DAILY_GOAL).map((item) => Boolean(item));

  if (glasses.length !== DAILY_GOAL) {
    return null;
  }

  return {
    date: candidate.date,
    glasses,
  };
}

export function syncStateToToday(state: WaterTrackerState, today = getTodayDate()): WaterTrackerState {
  if (state.date === today) {
    return state;
  }

  return createInitialState(today);
}

export function toggleGlassInState(state: WaterTrackerState, index: number): WaterTrackerState {
  return {
    ...state,
    glasses: state.glasses.map((glass, glassIndex) => (glassIndex === index ? !glass : glass)),
  };
}

export function sanitizeHistory(value: unknown): WaterHistory {
  if (!value || typeof value !== "object") {
    return {};
  }

  const entries: Array<[string, number]> = Object.entries(value as Record<string, unknown>).flatMap(
    ([date, count]) => {
      if (typeof date !== "string" || typeof count !== "number" || count < 0 || count > DAILY_GOAL) {
        return [];
      }

      return [[date, count]];
    },
  );

  return Object.fromEntries(entries);
}

export function upsertHistoryEntry(history: WaterHistory, state: WaterTrackerState): WaterHistory {
  return {
    ...history,
    [state.date]: countCompletedGlasses(state.glasses),
  };
}

export function formatDisplayDate(date: string): string {
  const parsedDate = new Date(`${date}T12:00:00`);

  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsedDate);
}

export function getTodayDisplayDate(): string {
  return new Intl.DateTimeFormat("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());
}
