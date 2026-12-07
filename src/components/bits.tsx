import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";

/* 4-point Y2K sparkle */
export function Star({ className, spin = false }: { className?: string; spin?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("inline-block shrink-0", spin && "spin-slow", className)}
      fill="currentColor"
    >
      <path d="M12 0.5 L14.4 9.6 L23.5 12 L14.4 14.4 L12 23.5 L9.6 14.4 L0.5 12 L9.6 9.6 Z" />
    </svg>
  );
}

export function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("inline-block shrink-0", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="square"
    >
      <path d="M6 18 L18 6 M8.5 6 H18 V15.5" />
    </svg>
  );
}

export function Barcode({ className }: { className?: string }) {
  const bars = [3, 1, 2, 1, 4, 1, 1, 2, 3, 1, 2, 4, 1, 1, 3, 2, 1, 1, 2, 3, 1, 4, 1, 2];
  let x = 0;
  return (
    <svg viewBox="0 0 60 20" aria-hidden="true" className={className} fill="currentColor">
      {bars.map((w, i) => {
        const rect = <rect key={i} x={x} y={0} width={w * 0.9} height={16} />;
        x += w * 0.9 + 1.1;
        return rect;
      })}
      <text x="0" y="20" fontSize="3.4" fontFamily="Space Mono, monospace" letterSpacing="0.35">
        8 9 3 4 0 2 · R U B Y · 2 0 2 6
      </text>
    </svg>
  );
}

/* Editorial section header: boxed index + rule + title + side note */
export function SectionHead({
  index,
  title,
  note,
  dark = false,
  className,
}: {
  index: string;
  title: ReactNode;
  note?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("mb-10 md:mb-14", className)}>
      <div
        className={cn(
          "flex items-center gap-3 border-t-2 pt-3",
          dark ? "border-paper/80" : "border-ink",
        )}
      >
        <span
          className={cn(
            "border px-2 py-0.5 font-mono text-[11px] tracking-[0.2em]",
            dark ? "border-paper/80 text-lime" : "border-ink bg-lime",
          )}
        >
          {index}
        </span>
        <span className={cn("font-mono text-[11px] uppercase tracking-[0.25em]", dark ? "text-paper/70" : "text-fade")}>
          {note}
        </span>
        <span className={cn("ml-auto hidden font-mono text-[11px] tracking-[0.2em] sm:block", dark ? "text-paper/50" : "text-fade")}>
          ✶ ✶ ✶
        </span>
      </div>
      <h2
        className={cn(
          "mt-5 font-display text-4xl font-black leading-[0.95] tracking-tight sm:text-5xl md:text-6xl",
          dark ? "text-paper" : "text-ink",
        )}
      >
        {title}
      </h2>
    </div>
  );
}

export function Chip({
  children,
  active = false,
  className,
  ...rest
}: {
  children: ReactNode;
  active?: boolean;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...rest}
      className={cn(
        "border-2 border-ink px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] transition-all duration-150",
        active
          ? "bg-ink text-lime shadow-hard-sm -translate-y-0.5"
          : "bg-paper text-ink hover:bg-lime hover:-translate-y-0.5 hover:shadow-hard-sm",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function Tag({ children, tone = "lime" }: { children: ReactNode; tone?: "lime" | "bubble" | "paper" | "none" }) {
  const tones = {
    lime: "bg-lime text-ink",
    bubble: "bg-bubble text-ink",
    paper: "bg-paper text-ink",
    none: "bg-transparent text-ink",
  };
  return (
    <span className={cn("inline-block border-2 border-ink px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em]", tones[tone])}>
      {children}
    </span>
  );
}

/* rotated sticker badge */
export function Sticker({
  children,
  className,
  tone = "lime",
}: {
  children: ReactNode;
  className?: string;
  tone?: "lime" | "bubble" | "ink" | "paper";
}) {
  const tones = {
    lime: "bg-lime text-ink border-ink",
    bubble: "bg-bubble text-ink border-ink",
    ink: "bg-ink text-paper border-ink",
    paper: "bg-paper text-ink border-ink",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border-2 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] shadow-hard-sm",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
