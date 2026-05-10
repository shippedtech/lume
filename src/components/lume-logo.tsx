import { cn } from "@/lib/utils";

export function LumeMark({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 shadow-[0_0_24px_-6px] shadow-orange-500/60",
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-4 w-4 text-white drop-shadow"
        aria-hidden
      >
        <path
          d="M12 3v3M5.5 5.5l2 2M3 12h3M18.5 5.5l-2 2M21 12h-3M12 9a4 4 0 0 0-2 7.5V18a2 2 0 0 0 2 2 2 2 0 0 0 2-2v-1.5A4 4 0 0 0 12 9Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function LumeWordmark({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <LumeMark />
      <div className="flex flex-col leading-none">
        <span className="text-base font-semibold tracking-tight">Lume</span>
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          support copilot
        </span>
      </div>
    </div>
  );
}
