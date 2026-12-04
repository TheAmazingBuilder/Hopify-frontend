import { cn } from "@/lib/utils";

/**
 * Hopify brand mark: rounded teal badge, medical cross and pulse line.
 * Vector recreation of the chosen logo (concept B), 2026-12-04.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 512 512"
      role="img"
      aria-label="Hopify"
      className={cn("h-10 w-10 shrink-0", className)}
    >
      <rect x="16" y="16" width="480" height="480" rx="112" fill="#0B5A66" />
      <rect x="143" y="150" width="84" height="212" rx="16" fill="#FFFFFF" />
      <rect x="79" y="214" width="212" height="84" rx="16" fill="#FFFFFF" />
      <polyline
        points="291,256 322,256 340,204 364,308 386,256 470,256"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="26"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark />
      <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        Hopify<span className="text-[#0B5A66] dark:text-teal-400">.</span>
      </span>
    </span>
  );
}
