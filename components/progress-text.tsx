type ProgressTextProps = {
  count: number;
  total: number;
};

export function ProgressText({ count, total }: ProgressTextProps) {
  return (
    <div className="space-y-2 text-center">
      <h1 className="text-balance font-[family:var(--font-display)] text-4xl leading-tight text-[var(--text-main)] sm:text-5xl">
        Сегодня: <span className="text-[var(--mint-strong)]">{count}</span> из{" "}
        <span className="text-[var(--sage)]">{total}</span> стаканов
      </h1>
      <p className="mx-auto max-w-[18rem] text-sm leading-6 text-[var(--text-soft)]">
        Восемь мягких напоминаний, чтобы поддерживать водный баланс в течение дня.
      </p>
    </div>
  );
}
