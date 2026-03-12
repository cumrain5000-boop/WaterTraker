export function CompletionMessage() {
  return (
    <div className="animate-float-in rounded-[1.6rem] border border-white/70 bg-[rgba(255,255,255,0.74)] px-5 py-4 text-center shadow-[0_20px_50px_rgba(139,201,175,0.18)] backdrop-blur-sm">
      <p className="font-[family:var(--font-display)] text-2xl text-[var(--text-main)]">
        Отлично! Сегодня вы выпили достаточно воды{" "}
        <span className="animate-soft-bounce inline-block">💧</span>
      </p>
    </div>
  );
}
