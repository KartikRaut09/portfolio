"use client";

import React from "react";
import { Mail, FileText, Heart } from "lucide-react";
import { GitHubIcon, LinkedInIcon, HuggingFaceIcon } from "@/components/ui/PixelIcons";
import { useWorld } from "@/components/providers/WorldProvider";
import type { ProfileData } from "@/lib/content";

export function Footer({ profile }: { profile: ProfileData }) {
  const { playSfx } = useWorld();

  return (
    <footer className="border-t-[3px] border-border-pixel bg-bg-alt pb-28 md:pb-8 pt-10 w-full max-w-full overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <div className="font-pixel text-xs text-accent mb-2">
            ★ {profile.name.toUpperCase()} — AI ENGINEER
          </div>
          <p className="text-xs font-mono text-ink-muted flex items-center justify-center md:justify-start gap-1.5">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-coral-pixel fill-coral-pixel" aria-hidden="true" />
            <span>Next.js · Tailwind · Web Audio 8-Bit Engine</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSfx("click")}
            aria-label="GitHub profile"
            title="GitHub"
            className="pixel-btn bg-surface-elevated text-ink p-2.5"
          >
            <GitHubIcon className="w-4 h-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSfx("click")}
            aria-label="LinkedIn profile"
            title="LinkedIn"
            className="pixel-btn bg-cyan-pixel text-[#09121a] p-2.5"
          >
            <LinkedInIcon className="w-4 h-4" />
          </a>
          <a
            href={profile.huggingface}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSfx("click")}
            aria-label="Hugging Face profile"
            title="Hugging Face"
            className="pixel-btn bg-surface-elevated text-accent p-2.5"
          >
            <HuggingFaceIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            onClick={() => playSfx("click")}
            aria-label="Send email"
            title="Email"
            className="pixel-btn bg-surface-elevated text-emerald-pixel p-2.5"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSfx("coin")}
            aria-label="Open Resume PDF"
            title="Resume PDF"
            className="pixel-btn bg-accent text-accent-ink px-3 py-2 flex items-center gap-1.5 font-pixel text-[9px]"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>CV</span>
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-6 pt-5 border-t-2 border-border-pixel/50 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-ink-muted">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>PRESS START TO CONNECT · NAGPUR, INDIA</span>
      </div>
    </footer>
  );
}
