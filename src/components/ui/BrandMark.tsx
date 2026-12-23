import { cn } from "@/lib/utils";

interface BrandMarkProps {
  inverted?: boolean;
  className?: string;
}

export function BrandMark({ inverted = false, className }: BrandMarkProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="40"
          height="40"
          rx="12"
          fill={inverted ? "rgba(255,255,255,0.12)" : "#0f2744"}
        />
        <path
          d="M7.5 20C10.8 14.3 15.1 11.5 20 11.5C24.9 11.5 29.2 14.3 32.5 20C29.2 25.7 24.9 28.5 20 28.5C15.1 28.5 10.8 25.7 7.5 20Z"
          stroke={inverted ? "#f2f6fa" : "#faf8f5"}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="20"
          cy="20"
          r="4.2"
          fill={inverted ? "#e8dfd3" : "#2e5e7e"}
        />
        <circle cx="21.4" cy="18.6" r="1.2" fill="#ffffff" />
      </svg>

      <span className="flex flex-col leading-tight">
        <span
          className={cn(
            "text-base font-bold tracking-tight sm:text-lg",
            inverted ? "text-white" : "text-navy"
          )}
        >
          بینا استودیو
        </span>
        <span
          className={cn(
            "text-[11px] font-medium",
            inverted ? "text-ice-strong/75" : "text-muted"
          )}
        >
          کلینیک تخصصی چشم‌پزشکی
        </span>
      </span>
    </span>
  );
}