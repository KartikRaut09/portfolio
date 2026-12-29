import React from "react";
import Image from "next/image";
import { GraduationCap, BookOpen, MapPin, ShieldCheck, Zap } from "lucide-react";
import { SectionBanner } from "@/components/ui/SectionBanner";
import { Reveal } from "@/components/ui/Reveal";
import type { ProfileData } from "@/lib/content";

export function CharacterSheet({ profile }: { profile: ProfileData }) {
  return (
    <section id="about" className="py-16 sm:py-24 w-full max-w-full overflow-x-clip scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <SectionBanner
            stage="STAGE 01 // ABOUT"
            title="CHARACTER SHEET"
            subtitle="End-to-end AI Engineer shipping LLM agents, grounded RAG pipelines, and reliable Python backends."
            accent="cyan"
          />
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Portrait Card with Breathing Aura */}
          <Reveal direction="left" className="lg:col-span-4">
            <div className="pixel-panel animate-avatar-aura p-4 space-y-4">
              <div className="group relative aspect-square w-full border-[3px] border-border-pixel bg-bg-alt overflow-hidden">
                <Image
                  src="/images/kartik-avatar.jpg"
                  alt="8-bit pixel art portrait of Kartik Raut"
                  fill
                  sizes="(max-width: 1024px) 100vw, 320px"
                  className="object-cover pixel-art transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="space-y-2 text-center">
                <h3 className="font-pixel text-sm text-ink">{profile.name.toUpperCase()}</h3>
                <p className="font-mono text-xs font-bold text-accent">{profile.role}</p>
                <div className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted">
                  <MapPin className="w-3.5 h-3.5 text-coral-pixel" />
                  <span>{profile.location}</span>
                </div>
              </div>

              <div className="pixel-panel-sm p-3 flex items-center justify-between text-[10px] font-mono">
                <span className="text-ink-muted">STATUS</span>
                <span className="text-emerald-pixel font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-emerald-pixel animate-pixel-blink" />
                  OPEN TO RELOCATE
                </span>
              </div>
            </div>
          </Reveal>

          {/* Education, Class Highlights & Coursework */}
          <Reveal direction="right" delay={120} className="lg:col-span-8 space-y-6">
            {/* Bio */}
            <div className="pixel-panel p-6 space-y-4">
              <div className="flex items-center gap-2 font-pixel text-[10px] text-cyan-pixel">
                <Zap className="w-4 h-4 text-accent" />
                <span>CLASS BRIEFING</span>
              </div>
              <p className="text-sm sm:text-base text-ink leading-relaxed">{profile.summary}</p>
              <div className="grid sm:grid-cols-3 gap-3 pt-2">
                {[
                  { label: "SPECIALTY", value: "LLM Agents & RAG" },
                  { label: "BACKEND", value: "FastAPI · Flask · Docker" },
                  { label: "PRACTICE", value: "Guardrails & Eval Sets" },
                ].map((stat) => (
                  <div key={stat.label} className="pixel-panel-sm p-3">
                    <div className="font-pixel text-[8px] text-ink-muted mb-1">{stat.label}</div>
                    <div className="font-mono text-xs font-bold text-accent">{stat.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Card */}
            <div className="pixel-panel p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="pixel-panel-sm p-2.5 text-accent shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-pixel text-[9px] text-emerald-pixel mb-1.5">
                      ACADEMY RECORD
                    </div>
                    <h3 className="font-mono text-base sm:text-lg font-bold text-ink">
                      {profile.education.university}
                    </h3>
                    <p className="text-sm text-ink-muted">{profile.education.degree}</p>
                    <p className="text-xs font-mono text-ink-muted mt-0.5">
                      {profile.education.location}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col sm:items-end gap-1.5">
                  <span className="pixel-panel-sm px-2.5 py-1 font-pixel text-[9px] text-accent">
                    CGPA {profile.education.cgpa}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {profile.education.duration}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t-2 border-border-pixel/60">
                <div className="flex items-center gap-2 font-pixel text-[9px] text-cyan-pixel mb-3">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>RELEVANT COURSEWORK</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {profile.education.coursework.map((course) => (
                    <span
                      key={course}
                      className="pixel-panel-sm px-2.5 py-1 text-xs font-mono text-ink"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Reliability Note */}
            <div className="pixel-panel-sm p-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-pixel shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm font-mono text-ink-muted leading-relaxed">
                Every system prioritizes measurable quality — structured JSON validation,
                deterministic routing, unit tests, and grounded evidence citations before shipping.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
