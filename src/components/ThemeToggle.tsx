type ThemeToggleProps = {
  isDark: boolean;
  onToggle: () => void;
};

export function ThemeToggle({ isDark, onToggle }: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`group relative inline-flex h-11 w-30 items-center overflow-hidden rounded-full border p-0.5 transition duration-500 hover:-translate-y-0.5 ${
        isDark
          ? "border-cyan-400/30 bg-slate-900/80 shadow-[0_10px_30px_rgba(8,47,73,0.35)] hover:bg-slate-900"
          : "border-slate-900/10 bg-white/90 shadow-[0_10px_30px_rgba(148,163,184,0.22)] hover:bg-white"
      }`}
      aria-label="Toggle theme"
    >
      <span
        className={`absolute inset-1 rounded-full transition duration-500 ${
          isDark
            ? "bg-[linear-gradient(135deg,rgba(30,41,59,0.96),rgba(51,65,85,0.92))]"
            : "bg-[linear-gradient(135deg,rgba(254,240,138,0.95),rgba(251,191,36,0.9))]"
        }`}
      />
      <span
        className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full transition duration-500 ${
          isDark
            ? "translate-x-[2.15rem] rotate-180 bg-slate-950 text-cyan-200 shadow-[0_0_18px_rgba(34,211,238,0.18)]"
            : "translate-x-0 rotate-0 bg-white text-amber-500 shadow-[0_8px_16px_rgba(251,191,36,0.28)]"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className={`absolute h-5 w-5 transition duration-500 ${
            isDark
              ? "scale-0 rotate-90 opacity-0"
              : "scale-100 rotate-0 opacity-100"
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4.25" />
          <path d="M12 2.75v2.5M12 18.75v2.5M21.25 12h-2.5M5.25 12h-2.5M18.54 5.46l-1.77 1.77M7.23 16.77l-1.77 1.77M18.54 18.54l-1.77-1.77M7.23 7.23L5.46 5.46" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          className={`absolute h-5 w-5 transition duration-500 ${
            isDark
              ? "scale-100 rotate-90 opacity-100"
              : "scale-0 rotate-180 opacity-0"
          }`}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M20.2 14.1a7.9 7.9 0 0 1-10.3-10 8.7 8.7 0 1 0 10.3 10Z" />
        </svg>
      </span>
    </button>
  );
}
