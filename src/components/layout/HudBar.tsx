"use client";

import React, { useEffect, useState } from "react";
import {
  Sun,
  Moon,
  Volume2,
  VolumeX,
  User,
  Cpu,
  ScrollText,
  Swords,
  GitBranch,
  Trophy,
  Mail,
  FileText,
  Menu,
  X,
} from "lucide-react";
import { useWorld } from "@/components/providers/WorldProvider";
import type { ProfileData } from "@/lib/content";

const NAV_ITEMS = [
  { href: "#about", label: "About", short: "STATS", icon: User },
  { href: "#skills", label: "Skills", short: "SKILL", icon: Cpu },
  { href: "#experience", label: "Experience", short: "LOG", icon: ScrollText },
  { href: "#projects", label: "Projects", short: "QUEST", icon: Swords },
  { href: "#github", label: "GitHub", short: "GIT", icon: GitBranch },
  { href: "#achievements", label: "Trophies", short: "LOOT", icon: Trophy },
  { href: "#contact", label: "Contact", short: "PORT", icon: Mail },
];

export function HudBar({ profile }: { profile: ProfileData }) {
  const { theme, toggleTheme, muted, toggleMute, playSfx } = useWorld();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeId, setActiveId] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);

      let current = "#home";
      for (const item of NAV_ITEMS) {
        const el = document.querySelector(item.href);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) current = item.href;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 w-full max-w-full z-50 border-b-[3px] border-border-pixel bg-bg/92 backdrop-blur-sm overflow-x-clip">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
          {/* Left Player Badge */}
          <a
            href="#home"
            onMouseEnter={() => playSfx("hover")}
            onClick={() => playSfx("warp")}
            className="flex items-center gap-2.5 group shrink-0"
            aria-label={`${profile.name} — Back to top`}
          >
            <span className="w-9 h-9 bg-accent text-accent-ink border-2 border-shadow-pixel shadow-[2px_2px_0_var(--world-shadow)] flex items-center justify-center font-pixel text-[11px] font-bold">
              KR
            </span>
            <div className="leading-tight hidden sm:block">
              <div className="font-pixel text-[10px] text-ink group-hover:text-accent transition-colors flex items-center gap-1.5">
                <span>{profile.name.toUpperCase()}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-pixel">
                <span className="inline-block w-2 h-2 bg-emerald-pixel animate-pixel-blink" />
                <span>OPEN TO WORK</span>
              </div>
            </div>
          </a>

          {/* Center Warp Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => playSfx("hover")}
                  onClick={() => playSfx("warp")}
                  className={`px-2.5 py-1.5 font-pixel text-[9px] border-2 transition-all duration-200 ${
                    isActive
                      ? "text-accent bg-surface-elevated border-accent shadow-[2px_2px_0_var(--world-shadow)]"
                      : "text-ink-muted hover:text-accent hover:bg-surface-elevated border-transparent hover:border-border-pixel"
                  }`}
                >
                  {item.short}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Theme Toggle, SFX Mute, Resume, Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              onMouseEnter={() => playSfx("hover")}
              aria-label={
                theme === "night"
                  ? "Switch to Day / Fantasy Sunset theme"
                  : "Switch to Night / Sci-Fi theme"
              }
              title={theme === "night" ? "Day / Fantasy Sunset Mode" : "Night / Sci-Fi Mode"}
              className="pixel-btn bg-surface-elevated text-ink px-2.5 py-1.5 flex items-center gap-1.5 font-pixel text-[9px] cursor-pointer"
            >
              {theme === "night" ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-accent" />
                  <span className="hidden sm:inline">SUN</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-cyan-pixel" />
                  <span className="hidden sm:inline">NIGHT</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Unmute retro sound effects" : "Mute retro sound effects"}
              aria-pressed={!muted}
              title={muted ? "Sound Effects: Muted (click to enable)" : "Sound Effects: On"}
              className={`pixel-btn px-2.5 py-1.5 flex items-center gap-1.5 font-pixel text-[9px] cursor-pointer ${
                muted ? "bg-surface-elevated text-ink-muted" : "bg-emerald-pixel text-[#06180d]"
              }`}
            >
              {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span className="hidden md:inline">{muted ? "SFX OFF" : "SFX ON"}</span>
            </button>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => playSfx("hover")}
              onClick={() => playSfx("coin")}
              aria-label="Open Resume PDF"
              title="Open Resume PDF"
              className="pixel-btn bg-accent text-accent-ink px-2.5 py-1.5 hidden sm:flex items-center gap-1.5 font-pixel text-[9px]"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>CV</span>
            </a>

            <button
              type="button"
              onClick={() => {
                playSfx("click");
                setDrawerOpen((v) => !v);
              }}
              aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
              className="pixel-btn bg-surface-elevated text-ink p-1.5 lg:hidden cursor-pointer"
            >
              {drawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Tablet/Mobile Slide-down Drawer */}
        {drawerOpen && (
          <nav
            aria-label="Mobile navigation menu"
            className="lg:hidden border-t-[3px] border-border-pixel bg-surface px-4 py-4 grid grid-cols-2 gap-2"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    playSfx("warp");
                    setDrawerOpen(false);
                  }}
                  className="pixel-panel-sm px-3 py-2.5 flex items-center gap-2 font-pixel text-[9px] text-ink hover:text-accent hover:border-accent"
                >
                  <Icon className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span>{item.label.toUpperCase()}</span>
                </a>
              );
            })}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                playSfx("coin");
                setDrawerOpen(false);
              }}
              className="pixel-btn bg-accent text-accent-ink px-3 py-2.5 flex items-center justify-center gap-2 font-pixel text-[9px] col-span-2 mt-1"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>VIEW RESUME PDF</span>
            </a>
          </nav>
        )}

        {/* Smooth Scrolling XP Progress Bar */}
        <div
          className="h-[3px] w-full bg-bg-alt/60 overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="h-full bg-gradient-to-r from-emerald-pixel via-cyan-pixel to-accent transition-[width] duration-150 ease-out"
            style={{ width: `${scrollPct}%` }}
          />
        </div>
      </header>

      {/* Bottom Compact Warp Bar (Mobile Only) — Solid Opaque to Prevent Text Bleed */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed bottom-0 left-0 right-0 z-50 md:hidden border-t-[3px] border-border-pixel bg-bg shadow-[0_-4px_0_var(--world-shadow)]"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="grid grid-cols-6 gap-0.5 px-1 py-1.5">
          {NAV_ITEMS.filter((i) => i.href !== "#github").map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => playSfx("warp")}
                aria-label={item.label}
                title={item.label}
                className="flex flex-col items-center justify-center gap-1 py-1 text-ink-muted hover:text-accent active:text-accent transition-colors"
              >
                <Icon className="w-4 h-4" />
                <span className="font-pixel text-[7px]">{item.short}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
