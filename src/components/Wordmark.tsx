import { cn } from "@/lib/utils";

/**
 * Original AHUJA logotype — exact squared, ultra-heavy lettering from the
 * AHUJA SPEAKERS visiting card & sister brand AHUJA MOBILES.
 */
export function AhujaLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-1.5 -1.5 285 47"
      role="img"
      aria-label="AHUJA"
      className={cn("block w-auto fill-current stroke-current", className)}
      strokeWidth="3"
      strokeLinejoin="round"
    >
      {/* A */}
      <path
        fillRule="evenodd"
        d="M0 44V7q0-7 7-7h36q7 0 7 7v37H36V33H14v11ZM14 11v12h22V11Z"
      />
      {/* H */}
      <path transform="translate(58 0)" d="M0 0H14V16H36V0H50V44H36V28H14V44H0Z" />
      {/* U */}
      <path transform="translate(116 0)" d="M0 0H14V30H36V0H50V37q0 7-7 7H7q-7 0-7-7Z" />
      {/* J */}
      <path transform="translate(174 0)" d="M36 0H50V37q0 7-7 7H7q-7 0-7-7V24H14V30H36Z" />
      {/* A */}
      <path
        transform="translate(232 0)"
        fillRule="evenodd"
        d="M0 44V7q0-7 7-7h36q7 0 7 7v37H36V33H14v11ZM14 11v12h22V11Z"
      />
    </svg>
  );
}

/** Logotype + SPEAKERS descriptor. Works on light & dark surfaces via `tone`. */
export function Wordmark({
  tone = "dark",
  size = "md",
  showEst = false,
  className,
}: {
  tone?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  showEst?: boolean;
  className?: string;
}) {
  const h = {
    sm: "h-[1.2rem] sm:h-[1.45rem]",
    md: "h-6 sm:h-7",
    lg: "h-8 sm:h-10",
  }[size];
  const subSize = {
    sm: "text-[0.58rem] tracking-[0.48em] sm:text-[0.66rem] sm:tracking-[0.54em]",
    md: "text-[0.66rem] tracking-[0.56em]",
    lg: "text-[0.72rem] tracking-[0.58em]",
  }[size];

  return (
    <span
      className={cn(
        "inline-flex flex-col leading-none",
        tone === "dark" ? "text-slate" : "text-ivory",
        className
      )}
    >
      <AhujaLogo className={h} />
      <span
        aria-hidden
        className={cn(
          "mt-[0.5em] flex items-center gap-2 font-bold uppercase",
          subSize,
          tone === "dark" ? "text-bronze-deep" : "text-bronze"
        )}
      >
        <span>SPEAKERS</span>
        {showEst && (
          <span
            className={cn(
              "tracking-[0.2em] font-semibold",
              tone === "dark" ? "text-muted" : "text-ivory/50"
            )}
          >
            · 1990
          </span>
        )}
      </span>
    </span>
  );
}
