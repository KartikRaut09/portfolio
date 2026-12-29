"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { FileText, Swords, MapPin, Sparkles } from "lucide-react";
import { PixelButton } from "@/components/ui/PixelButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/PixelIcons";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import type { ProfileData } from "@/lib/content";

interface HeroWorldProps {
  profile: ProfileData;
  repoCount: number;
  projectCount: number;
}

const TICKER_ITEMS = [
  "GENAI ENGINEER",
  "LLM AGENTS",
  "RAG PIPELINES",
  "GRPO FINE-TUNING",
  "FASTAPI & FLASK",
  "DOCKER & PYTEST",
  "~40% COST CUT",
  "OPEN TO RELOCATE",
  "IMMEDIATE JOINER",
];

export function HeroWorld({ profile, repoCount, projectCount }: HeroWorldProps) {
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 1.2) {
        setParallaxY(window.scrollY * 0.22);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative w-full max-w-full min-h-[74svh] lg:min-h-[80vh] pt-16 sm:pt-20 pb-0 flex flex-col justify-between overflow-hidden border-b-[4px] border-border-pixel"
    >
      {/* Dual Cross-Fading 8-Bit World Backdrops with Smooth Parallax + Ken Burns */}
      <div
        className="absolute inset-0 z-0 pointer-events-none select-none"
        style={{
          transform: `translate3d(0, ${parallaxY}px, 0)`,
          willChange: "transform",
        }}
      >
        <div className="theme-only-night absolute inset-0">
          <Image
            src="/images/hero-night.jpg"
            alt="8-bit retro sci-fi space galaxy and cyberpunk city skyline"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center pixel-art animate-hero-kenburns"
          />
        </div>
        <div className="theme-only-sunset absolute inset-0">
          <Image
            src="/images/hero-sunset.jpg"
            alt="8-bit fantasy golden-hour sunset hills and pixel castle"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center pixel-art animate-hero-kenburns"
          />
        </div>

        {/* Readability Overlay + Subtle Scanlines + Bottom Fade */}
        <div className="hero-overlay absolute inset-0" />
        <div className="pixel-scanlines absolute inset-0 opacity-15" />
        <div className="hero-bottom-fade absolute inset-x-0 bottom-0 h-16" />

        {/* Subtle Twinkling Pixel Stars (visible mostly in night mode) */}
        <span className="theme-only-night absolute top-[18%] left-[12%] w-1.5 h-1.5 bg-cyan-pixel animate-pixel-twinkle" />
        <span
          className="theme-only-night absolute top-[28%] left-[44%] w-1.5 h-1.5 bg-accent animate-pixel-twinkle"
          style={{ animationDelay: "0.7s" }}
        />
        <span
          className="theme-only-night absolute top-[14%] left-[58%] w-2 h-2 bg-white animate-pixel-twinkle"
          style={{ animationDelay: "1.4s" }}
        />
      </div>

      {/* Foreground Title Screen */}
      <div className="relative z-10 flex-1 flex items-center py-6 sm:py-10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full grid lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <div className="lg:col-span-8 space-y-4 sm:space-y-5 min-w-0">
            {/* Status Chip */}
            <div
              className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 pixel-panel-sm px-3 py-1.5 max-w-full animate-hero-enter"
              style={{ animationDelay: "60ms" }}
            >
              <span className="inline-flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-emerald-pixel animate-pixel-blink shrink-0" />
                <span className="font-pixel text-[9px] sm:text-[10px] text-emerald-pixel">
                  IMMEDIATE JOINER
                </span>
              </span>
              <span className="hidden sm:inline text-ink-muted font-mono text-xs">|</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-ink-muted">
                <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                {profile.location}
              </span>
            </div>

            {/* Pixel Headline */}
            <div
              className="space-y-3 animate-hero-enter min-w-0"
              style={{ animationDelay: "160ms" }}
            >
              <p className="font-pixel text-[9px] sm:text-xs text-cyan-pixel tracking-wider uppercase flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-accent animate-bounce-soft shrink-0" />
                <span>PLAYER 1 READY — WORLD 2026</span>
              </p>
              <h1 className="font-pixel text-[24px] sm:text-5xl lg:text-[52px] leading-[1.28] sm:leading-[1.2] text-ink drop-shadow-[3px_3px_0_var(--world-shadow)] sm:drop-shadow-[4px_4px_0_var(--world-shadow)] break-words">
                {profile.name.toUpperCase()}
              </h1>
              <p className="font-mono text-sm sm:text-lg font-bold text-accent tracking-wide">
                {profile.headline}
              </p>
            </div>

            {/* Summary Box */}
            <p
              className="pixel-panel bg-surface/92 px-4 sm:px-5 py-3.5 text-sm sm:text-base text-ink leading-relaxed max-w-2xl animate-hero-enter"
              style={{ animationDelay: "260ms" }}
            >
              {profile.summary}
            </p>

            {/* Primary Action Buttons */}
            <div
              className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1 animate-hero-enter"
              style={{ animationDelay: "360ms" }}
            >
              <PixelButton
                href="/resume.pdf"
                target="_blank"
                variant="amber"
                size="md"
                sfx="coin"
                className="w-full sm:w-auto sm:px-5 sm:py-3"
                ariaLabel="View Resume PDF"
              >
                <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>VIEW RESUME</span>
              </PixelButton>

              <PixelButton
                href="#projects"
                variant="cyan"
                size="md"
                sfx="warp"
                className="w-full sm:w-auto sm:px-5 sm:py-3"
                ariaLabel="Explore top 8 ranked projects"
              >
                <Swords className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>QUESTS</span>
              </PixelButton>

              <PixelButton
                href={profile.github}
                target="_blank"
                variant="ghost"
                size="md"
                className="w-full sm:w-auto sm:px-5 sm:py-3"
                ariaLabel="Open Kartik Raut GitHub profile"
              >
                <GitHubIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>GITHUB</span>
              </PixelButton>

              <PixelButton
                href={profile.linkedin}
                target="_blank"
                variant="ghost"
                size="md"
                className="w-full sm:w-auto sm:px-5 sm:py-3"
                ariaLabel="Open Kartik Raut LinkedIn profile"
              >
                <LinkedInIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-pixel shrink-0" />
                <span>LINKEDIN</span>
              </PixelButton>
            </div>
          </div>

          {/* Right Floating Pixel HUD Stat Card */}
          <div
            className="lg:col-span-4 hidden sm:block animate-hero-enter"
            style={{ animationDelay: "440ms" }}
          >
            <div className="pixel-panel p-5 space-y-4 animate-pixel-float max-w-sm lg:ml-auto">
              <div className="flex items-center justify-between border-b-2 border-border-pixel pb-3">
                <span className="font-pixel text-[10px] text-accent">PLAYER STATUS</span>
                <span className="font-pixel text-[10px] text-emerald-pixel">
                  LV.<AnimatedCounter value={profile.level} />
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 font-mono">
                <div className="pixel-panel-sm p-3 text-center hover:-translate-y-0.5 hover:border-cyan-pixel">
                  <div className="font-pixel text-lg text-cyan-pixel">
                    <AnimatedCounter value={projectCount} />
                  </div>
                  <div className="text-[10px] text-ink-muted mt-1 uppercase">Ranked Quests</div>
                </div>
                <div className="pixel-panel-sm p-3 text-center hover:-translate-y-0.5 hover:border-accent">
                  <div className="font-pixel text-lg text-accent">
                    <AnimatedCounter value={repoCount} />
                  </div>
                  <div className="text-[10px] text-ink-muted mt-1 uppercase">GitHub Repos</div>
                </div>
                <div className="pixel-panel-sm p-3 text-center hover:-translate-y-0.5 hover:border-emerald-pixel">
                  <div className="font-pixel text-lg text-emerald-pixel">
                    <AnimatedCounter value={40} prefix="~" suffix="%" />
                  </div>
                  <div className="text-[10px] text-ink-muted mt-1 uppercase">Cost Saved</div>
                </div>
                <div className="pixel-panel-sm p-3 text-center hover:-translate-y-0.5 hover:border-coral-pixel">
                  <div className="font-pixel text-lg text-coral-pixel">
                    <AnimatedCounter value={3} suffix="×" />
                  </div>
                  <div className="text-[10px] text-ink-muted mt-1 uppercase">Hack Awards</div>
                </div>
              </div>

              {/* Animated Shimmering Retro XP Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between font-pixel text-[8px] text-ink-muted">
                  <span>AI / GENAI XP</span>
                  <span className="text-accent">READY</span>
                </div>
                <div className="h-4 border-2 border-shadow-pixel bg-bg-alt p-0.5">
                  <div className="animate-xp-shimmer h-full w-[88%] bg-gradient-to-r from-emerald-pixel via-cyan-pixel to-accent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

        {/* Moving Retro Marquee Ticker Ribbon */}
      <div
        className="relative z-10 w-full max-w-full border-t-[3px] border-border-pixel bg-surface py-2.5 overflow-hidden select-none"
        aria-hidden="true"
      >
        <div className="animate-marquee flex items-center gap-8 font-pixel text-[9px] sm:text-[10px] text-accent">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-3 whitespace-nowrap">
              <span className="w-2 h-2 bg-cyan-pixel inline-block" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
