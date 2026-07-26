"use client";

import { forwardRef, useCallback, useState } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "accent" | "outline" | "ghost" | "soft";
type Size = "sm" | "md" | "lg" | "icon";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:brightness-110 shadow-brand hover:shadow-lift",
  secondary:
    "bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-soft hover:shadow-lift",
  accent: "bg-accent text-accent-foreground hover:brightness-105 shadow-soft hover:shadow-lift",
  outline:
    "bg-card text-foreground border border-border hover:border-primary hover:text-primary shadow-soft",
  ghost: "bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground",
  soft: "bg-primary-soft text-primary hover:bg-primary hover:text-primary-foreground",
};

const SIZES: Record<Size, string> = {
  sm: "h-10 px-4 text-xs gap-1.5",
  md: "h-12 px-6 text-sm gap-2",
  lg: "h-14 px-8 text-base gap-2.5",
  icon: "h-12 w-12 p-0",
};

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  loadingText?: string;
  fullWidth?: boolean;
  children?: ReactNode;
}

/**
 * Shared button primitive: fixed 48px default height, 14px radius,
 * hover lift, focus ring and a lightweight ripple micro-interaction.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "md",
    loading = false,
    loadingText,
    fullWidth = false,
    className,
    children,
    disabled,
    onClick,
    ...props
  },
  ref
) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const id = Date.now();
      setRipples((prev) => [
        ...prev,
        { id, x: event.clientX - rect.left, y: event.clientY - rect.top },
      ]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((ripple) => ripple.id !== id));
      }, 600);

      onClick?.(event);
    },
    [onClick]
  );

  return (
    <button
      ref={ref}
      onClick={handleClick}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        "relative inline-flex items-center justify-center overflow-hidden rounded-[14px] font-semibold",
        "transition-all duration-300 active:scale-[0.97]",
        "disabled:pointer-events-none disabled:opacity-55 disabled:shadow-none",
        VARIANTS[variant],
        SIZES[size],
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          aria-hidden="true"
          className="pointer-events-none absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current opacity-30"
          style={{
            left: ripple.x,
            top: ripple.y,
            animation: "ripple 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards",
          }}
        />
      ))}

      {loading ? (
        <>
          <Loader2 className="h-[18px] w-[18px] animate-spin" aria-hidden="true" />
          <span>{loadingText ?? children}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
});
