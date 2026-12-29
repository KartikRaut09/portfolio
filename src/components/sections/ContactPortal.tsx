"use client";

import React, { useState } from "react";
import { Mail, Copy, Check, FileText, ExternalLink, MapPin } from "lucide-react";
import { SectionBanner } from "@/components/ui/SectionBanner";
import { PixelButton } from "@/components/ui/PixelButton";
import { Reveal } from "@/components/ui/Reveal";
import { GitHubIcon, LinkedInIcon, HuggingFaceIcon } from "@/components/ui/PixelIcons";
import { useWorld } from "@/components/providers/WorldProvider";
import type { ProfileData } from "@/lib/content";

export function ContactPortal({
  profile,
  repoCount,
}: {
  profile: ProfileData;
  repoCount: number;
}) {
  const { playSfx } = useWorld();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      playSfx("coin");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 w-full max-w-full overflow-x-clip scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <SectionBanner
            stage="STAGE 07 // GUILD PORTAL"
            title="CONNECT & HIRE"
            subtitle="Immediate joiner, open to relocation across India. Reach out via LinkedIn, GitHub, or direct email."
            accent="emerald"
          />
        </Reveal>

        {/* LinkedIn & GitHub Branded Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* LinkedIn Card */}
          <Reveal direction="left">
          <div className="pixel-panel pixel-panel-hover p-6 flex flex-col gap-5 h-full">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-cyan-pixel text-[#09121a] border-2 border-shadow-pixel shadow-[3px_3px_0_var(--world-shadow)]">
                  <LinkedInIcon className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-pixel text-[9px] text-cyan-pixel">LINKEDIN PROFILE</div>
                  <h3 className="font-mono text-lg font-bold text-ink mt-1">{profile.name}</h3>
                </div>
              </div>
              <span className="pixel-panel-sm px-2 py-1 font-pixel text-[7px] text-emerald-pixel">
                ACTIVE
              </span>
            </div>

            <p className="text-sm text-ink-muted leading-relaxed">
              {profile.headline}. Connect for AI/ML Engineer, GenAI, LLM Agent, or Python Backend
              roles.
            </p>

            <div className="flex items-center gap-2 text-xs font-mono text-ink-muted">
              <MapPin className="w-3.5 h-3.5 text-accent" />
              <span>{profile.availability}</span>
            </div>

            <PixelButton
              href={profile.linkedin}
              target="_blank"
              variant="cyan"
              size="md"
              sfx="coin"
              className="mt-auto"
              ariaLabel="Connect with Kartik Raut on LinkedIn"
            >
              <LinkedInIcon className="w-4 h-4" />
              <span>CONNECT ON LINKEDIN</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </PixelButton>
          </div>
          </Reveal>

          {/* GitHub Card */}
          <Reveal direction="right" delay={100}>
          <div className="pixel-panel pixel-panel-hover p-6 flex flex-col gap-5 h-full">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-accent text-accent-ink border-2 border-shadow-pixel shadow-[3px_3px_0_var(--world-shadow)]">
                  <GitHubIcon className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-pixel text-[9px] text-accent">GITHUB PROFILE</div>
                  <h3 className="font-mono text-lg font-bold text-ink mt-1">
                    @{profile.handle}
                  </h3>
                </div>
              </div>
              <span className="pixel-panel-sm px-2 py-1 font-pixel text-[7px] text-accent">
                {repoCount} REPOS
              </span>
            </div>

            <p className="text-sm text-ink-muted leading-relaxed">
              Browse all open-source AI agents, RAG pipelines, FastAPI backends, fine-tuning
              scripts, and hackathon submissions.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-2">
              <PixelButton
                href={profile.github}
                target="_blank"
                variant="amber"
                size="md"
                sfx="coin"
                className="w-full sm:flex-1"
                ariaLabel="Open Kartik Raut GitHub profile"
              >
                <GitHubIcon className="w-4 h-4 shrink-0" />
                <span>GITHUB</span>
              </PixelButton>

              <PixelButton
                href={profile.huggingface}
                target="_blank"
                variant="ghost"
                size="md"
                className="w-full sm:w-auto"
                ariaLabel="Open Kartik Raut Hugging Face profile"
              >
                <HuggingFaceIcon className="w-4 h-4 text-accent shrink-0" />
                <span>HUGGING FACE</span>
              </PixelButton>
            </div>
          </div>
          </Reveal>
        </div>

        {/* Direct Email + Resume Strip */}
        <Reveal delay={140}>
        <div className="pixel-panel p-6 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-3 text-center md:text-left">
            <div className="pixel-panel-sm p-3 text-emerald-pixel hidden sm:block">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <div className="font-pixel text-[9px] text-emerald-pixel mb-1">
                DIRECT DISPATCH
              </div>
              <div className="font-mono text-sm sm:text-base font-bold text-ink break-all">
                {profile.email}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <PixelButton
              href={`mailto:${profile.email}`}
              variant="emerald"
              size="md"
              sfx="coin"
              ariaLabel="Send email to Kartik Raut"
            >
              <Mail className="w-4 h-4" />
              <span>SEND EMAIL</span>
            </PixelButton>

            <PixelButton
              onClick={handleCopyEmail}
              variant="ghost"
              size="md"
              sfx="click"
              ariaLabel="Copy email address to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-pixel" />
                  <span className="text-emerald-pixel">COPIED!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>COPY EMAIL</span>
                </>
              )}
            </PixelButton>

            <PixelButton
              href="/resume.pdf"
              target="_blank"
              variant="amber"
              size="md"
              sfx="coin"
              ariaLabel="Download Resume PDF"
            >
              <FileText className="w-4 h-4" />
              <span>RESUME PDF</span>
            </PixelButton>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
