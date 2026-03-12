type GlassItemProps = {
  active: boolean;
  index: number;
  onToggle: (index: number) => void;
};

export function GlassItem({ active, index, onToggle }: GlassItemProps) {
  return (
    <button
      type="button"
      onClick={() => onToggle(index)}
      aria-pressed={active}
      aria-label={active ? `Стакан ${index + 1} отмечен` : `Отметить стакан ${index + 1}`}
      className={[
        "group relative flex aspect-[0.72] min-h-24 items-center justify-center overflow-hidden rounded-[1.5rem] border px-2 py-3 transition duration-300 ease-out sm:min-h-28 sm:px-3 sm:py-4",
        "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[rgba(139,201,175,0.3)]",
        active
          ? "border-white/85 bg-[linear-gradient(180deg,rgba(207,245,231,0.98),rgba(164,225,203,0.95))] shadow-[0_16px_32px_rgba(139,201,175,0.28)]"
          : "border-[var(--stroke)] bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(255,246,229,0.8))] shadow-[0_12px_26px_rgba(164,179,158,0.1)] hover:-translate-y-1 hover:shadow-[0_16px_30px_rgba(164,179,158,0.18)]",
        ].join(" ")}
    >
      <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.72),transparent_48%)]" />
      <span
        className={[
          "pointer-events-none absolute left-1/2 top-3 h-6 w-6 -translate-x-1/2 rounded-full bg-[rgba(255,255,255,0.72)] blur-md transition-opacity duration-300",
          active ? "opacity-100" : "opacity-0",
        ].join(" ")}
      />
      <span className="relative flex h-full w-full items-center justify-center">
        <span className="relative h-full w-full max-w-[4.5rem]">
          <svg
            viewBox="0 0 120 160"
            className="h-full w-full drop-shadow-[0_14px_26px_rgba(140,167,154,0.16)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={`glass-fill-${index}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.72)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.18)" />
              </linearGradient>
              <linearGradient id={`water-fill-${index}`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={active ? "#dff9ef" : "#eef6fb"} />
                <stop offset="100%" stopColor={active ? "#9edbbf" : "#dcecf4"} />
              </linearGradient>
            </defs>

            <path
              d="M28 18h64l-9 117c-.6 8-7.2 14-15.2 14H52.2c-8 0-14.6-6-15.2-14L28 18Z"
              fill={`url(#glass-fill-${index})`}
              stroke={active ? "rgba(255,255,255,0.95)" : "rgba(166,184,171,0.7)"}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M35 31h50"
              stroke="rgba(255,255,255,0.88)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d={
                active
                  ? "M39 83c7 3 14 5 21 5 9 0 14-4 21-4 5 0 9 1 13 3l-4 47c-.5 6.8-6.1 12-12.9 12H49c-6.8 0-12.4-5.2-12.9-12L39 83Z"
                  : "M39 116c8 2 15 4 22 4 8 0 14-3 20-3 5 0 9 1 13 2l-2.7 15c-.5 6.8-6.1 12-12.9 12H49c-6.8 0-12.4-5.2-12.9-12L39 116Z"
              }
              fill={`url(#water-fill-${index})`}
              opacity={active ? "0.92" : "0.5"}
            />
            <path
              d={active ? "M41 84c7 2 12 4 19 4 8 0 13-4 20-4 4 0 8 1 11 2" : "M41 116c7 2 12 3 19 3 8 0 13-3 20-3 4 0 8 1 11 2"}
              fill="none"
              stroke="rgba(255,255,255,0.9)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M45 32c-3 18-5 39-5 61 0 17 1.2 33.8 3.8 49.8"
              fill="none"
              stroke="rgba(255,255,255,0.52)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <ellipse
              cx="68"
              cy="57"
              rx="18"
              ry="27"
              fill="rgba(255,255,255,0.12)"
            />
          </svg>

          <span
            className={[
              "absolute left-1/2 top-[16%] -translate-x-1/2 text-[0.95rem] transition-all duration-300",
              active ? "animate-pulse-drop opacity-100" : "opacity-0",
            ].join(" ")}
            aria-hidden="true"
          >
            💧
          </span>
        </span>
        <span
          className={[
            "absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/75 bg-[rgba(255,250,244,0.95)] text-sm text-[var(--mint-strong)] shadow-[0_8px_18px_rgba(255,255,255,0.28)] transition-all sm:right-3 sm:top-3 sm:h-8 sm:w-8",
            active ? "scale-100 opacity-100" : "scale-75 opacity-0",
          ].join(" ")}
          aria-hidden="true"
        >
          ✓
        </span>
      </span>
    </button>
  );
}
