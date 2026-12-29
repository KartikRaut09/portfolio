import React from "react";

interface SectionBannerProps {
  stage: string;
  title: string;
  subtitle?: string;
  accent?: "amber" | "cyan" | "emerald" | "coral";
}

const accentText = {
  amber: "text-accent",
  cyan: "text-cyan-pixel",
  emerald: "text-emerald-pixel",
  coral: "text-coral-pixel",
};

const accentBg = {
  amber: "bg-accent",
  cyan: "bg-cyan-pixel",
  emerald: "bg-emerald-pixel",
  coral: "bg-coral-pixel",
};

export function SectionBanner({
  stage,
  title,
  subtitle,
  accent = "amber",
}: SectionBannerProps) {
  return (
    <div className="mb-10 sm:mb-12">
      <div className="flex items-center gap-3 mb-3">
        <span className={`inline-block w-3 h-3 ${accentBg[accent]} shadow-[2px_2px_0_var(--world-shadow)]`} />
        <span className={`font-pixel text-[10px] sm:text-xs tracking-wider uppercase ${accentText[accent]}`}>
          {stage}
        </span>
        <span className="h-[3px] flex-1 bg-border-pixel/70" />
      </div>
      <h2 className="font-pixel text-[15px] sm:text-2xl md:text-3xl leading-relaxed sm:leading-snug text-ink tracking-tight break-words">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base text-ink-muted max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
