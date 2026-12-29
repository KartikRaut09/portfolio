"use client";

import React from "react";
import { useWorld, type SfxKind } from "@/components/providers/WorldProvider";

type Variant = "amber" | "cyan" | "emerald" | "coral" | "ghost";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  amber: "bg-accent text-accent-ink",
  cyan: "bg-cyan-pixel text-[#09121a]",
  emerald: "bg-emerald-pixel text-[#06180d]",
  coral: "bg-coral-pixel text-white",
  ghost: "bg-surface-elevated text-ink",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-3 py-1.5 text-[10px] gap-1.5",
  md: "px-4 py-2.5 text-[10px] sm:text-xs gap-2",
  lg: "px-5 py-3 text-[11px] sm:text-xs gap-2.5",
};

interface PixelButtonProps {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
  title?: string;
  sfx?: SfxKind;
  type?: "button" | "submit";
}

export function PixelButton({
  children,
  variant = "amber",
  size = "md",
  href,
  target,
  rel,
  onClick,
  className = "",
  ariaLabel,
  title,
  sfx = "click",
  type = "button",
}: PixelButtonProps) {
  const { playSfx } = useWorld();
  const base = `pixel-btn inline-flex items-center justify-center font-pixel uppercase tracking-wide whitespace-nowrap cursor-pointer select-none ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (href) {
    const safeRel = target === "_blank" ? rel ?? "noopener noreferrer" : rel;
    return (
      <a
        href={href}
        target={target}
        rel={safeRel}
        aria-label={ariaLabel}
        title={title}
        onMouseEnter={() => playSfx("hover")}
        onClick={() => {
          playSfx(sfx);
          onClick?.();
        }}
        className={base}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      aria-label={ariaLabel}
      title={title}
      onMouseEnter={() => playSfx("hover")}
      onClick={() => {
        playSfx(sfx);
        onClick?.();
      }}
      className={base}
    >
      {children}
    </button>
  );
}
