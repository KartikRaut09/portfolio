"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ExternalLink, ChevronRight } from "lucide-react";
import { SectionBanner } from "@/components/ui/SectionBanner";
import { PixelButton } from "@/components/ui/PixelButton";
import { GitHubIcon, HuggingFaceIcon } from "@/components/ui/PixelIcons";
import { Reveal } from "@/components/ui/Reveal";
import { useWorld } from "@/components/providers/WorldProvider";
import type { ProjectItem } from "@/lib/content";

type Filter = "ALL" | "FLAGSHIP" | "CORE AI" | "APPLIED";

const TIER_STYLES: Record<ProjectItem["tier"], string> = {
  FLAGSHIP: "bg-accent text-accent-ink border-shadow-pixel",
  "CORE AI": "bg-cyan-pixel text-[#09121a] border-shadow-pixel",
  APPLIED: "bg-emerald-pixel text-[#06180d] border-shadow-pixel",
};

export function QuestBoard({ projects }: { projects: ProjectItem[] }) {
  const { playSfx } = useWorld();
  const [filter, setFilter] = useState<Filter>("ALL");

  const visible =
    filter === "ALL" ? projects : projects.filter((p) => p.tier === filter);
  const featured = visible.filter((p) => p.featured);
  const secondary = visible.filter((p) => !p.featured);

  const counts = {
    ALL: projects.length,
    FLAGSHIP: projects.filter((p) => p.tier === "FLAGSHIP").length,
    "CORE AI": projects.filter((p) => p.tier === "CORE AI").length,
    APPLIED: projects.filter((p) => p.tier === "APPLIED").length,
  };

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 w-full max-w-full overflow-x-clip bg-bg-alt border-y-[4px] border-border-pixel scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <Reveal className="flex-1">
            <SectionBanner
              stage="STAGE 04 // QUEST BOARD"
              title="TOP 8 PROJECTS"
              subtitle="Ranked #1 to #8 with custom 8-bit pixel world artwork for every project — linked directly to live code and demos."
              accent="coral"
            />
          </Reveal>

          {/* Rank Filter Chips */}
          <div
            className="flex flex-wrap gap-2 pb-2 lg:pb-12"
            role="group"
            aria-label="Filter projects by rank"
          >
            {(["ALL", "FLAGSHIP", "CORE AI", "APPLIED"] as Filter[]).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    playSfx("toggle");
                    setFilter(tab);
                  }}
                  onMouseEnter={() => playSfx("hover")}
                  aria-pressed={active}
                  className={`pixel-btn px-3 py-1.5 font-pixel text-[9px] cursor-pointer ${
                    active
                      ? "bg-accent text-accent-ink"
                      : "bg-surface-elevated text-ink-muted hover:text-ink"
                  }`}
                >
                  {tab} ({counts[tab]})
                </button>
              );
            })}
          </div>
        </div>

        {/* S-Rank Featured Quests (with custom 8-bit biome pixel art) */}
        {featured.length > 0 && (
          <div className="space-y-8 mb-12">
            {featured.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 90}>
                <article
                  onMouseEnter={() => playSfx("hover")}
                  className="group pixel-panel pixel-panel-hover overflow-hidden grid lg:grid-cols-12"
                >
                  {/* Pixel Art Biome Banner with Smooth Hover Zoom */}
                  <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[260px] border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-border-pixel bg-bg overflow-hidden">
                    {project.image && (
                      <Image
                        src={project.image}
                        alt={`${project.title} 8-bit pixel art scene`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 480px"
                        className="object-cover pixel-art transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    )}
                    <div className="pixel-scanlines absolute inset-0 opacity-20 pointer-events-none" />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span
                        className={`px-2.5 py-1 border-2 font-pixel text-[9px] shadow-[2px_2px_0_var(--world-shadow)] ${TIER_STYLES[project.tier]}`}
                      >
                        #{String(project.rank).padStart(2, "0")} · {project.tier}
                      </span>
                    </div>
                    <span className="absolute bottom-3 right-3 px-2 py-1 border-2 border-shadow-pixel bg-bg/90 font-pixel text-[8px] text-ink">
                      {project.date.toUpperCase()}
                    </span>
                  </div>

                  {/* Quest Content */}
                  <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col gap-4">
                    <div>
                      <h3 className="font-pixel text-base sm:text-lg text-ink leading-snug group-hover:text-accent transition-colors">
                        {project.title.toUpperCase()}
                      </h3>
                      <p className="font-mono text-xs sm:text-sm font-bold text-cyan-pixel mt-1">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm text-ink-muted leading-relaxed">{project.summary}</p>

                    {/* Metrics */}
                    <div className="flex flex-wrap gap-2">
                      {project.metrics.map((m) => (
                        <span
                          key={m}
                          className="px-2 py-1 border-2 border-accent/60 bg-accent/10 font-pixel text-[8px] text-accent"
                        >
                          ★ {m}
                        </span>
                      ))}
                    </div>

                    {/* Key Highlights */}
                    <ul className="space-y-1.5">
                      {project.highlights.map((bullet, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs sm:text-sm text-ink leading-relaxed"
                        >
                          <ChevronRight className="w-3.5 h-3.5 text-emerald-pixel shrink-0 mt-1" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t-2 border-border-pixel/60">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="pixel-panel-sm px-2 py-0.5 text-[11px] font-mono text-ink-muted hover:text-accent hover:border-accent"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2.5 pt-1 mt-auto">
                      <PixelButton
                        href={project.github}
                        target="_blank"
                        variant="ghost"
                        size="sm"
                        ariaLabel={`View ${project.title} source code on GitHub`}
                      >
                        <GitHubIcon className="w-3.5 h-3.5" />
                        <span>SOURCE CODE</span>
                      </PixelButton>

                      {project.demo && (
                        <PixelButton
                          href={project.demo}
                          target="_blank"
                          variant={project.demoLabel === "HF Model" ? "amber" : "cyan"}
                          size="sm"
                          sfx="coin"
                          ariaLabel={`Open ${project.title} ${project.demoLabel ?? "demo"}`}
                        >
                          {project.demoLabel === "HF Model" ? (
                            <HuggingFaceIcon className="w-3.5 h-3.5" />
                          ) : (
                            <ExternalLink className="w-3.5 h-3.5" />
                          )}
                          <span>{(project.demoLabel ?? "LIVE DEMO").toUpperCase()}</span>
                        </PixelButton>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        {/* Ranked Secondary Quests (#04 - #08) — All with Custom Pixel Art! */}
        {secondary.length > 0 && (
          <div>
            {filter === "ALL" && (
              <Reveal className="flex items-center gap-3 mb-6">
                <span className="font-pixel text-[10px] text-cyan-pixel">
                  MORE RANKED QUESTS (#04–#08)
                </span>
                <span className="h-[2px] flex-1 bg-border-pixel/60" />
              </Reveal>
            )}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {secondary.map((project, idx) => (
                <Reveal key={project.slug} delay={(idx % 3) * 80}>
                  <article
                    onMouseEnter={() => playSfx("hover")}
                    className="group pixel-panel pixel-panel-hover flex flex-col h-full overflow-hidden"
                  >
                    {/* Custom Pixel Art Banner with Smooth Zoom */}
                    <div className="relative h-44 border-b-[3px] border-border-pixel bg-bg overflow-hidden">
                      {project.image && (
                        <Image
                          src={project.image}
                          alt={`${project.title} 8-bit pixel art scene`}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                          className="object-cover pixel-art transition-transform duration-700 ease-out group-hover:scale-108"
                        />
                      )}
                      <div className="pixel-scanlines absolute inset-0 opacity-20 pointer-events-none" />
                      <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/65 to-transparent pointer-events-none" />
                      <span
                        className={`absolute top-2.5 left-2.5 px-2 py-0.5 border-2 font-pixel text-[8px] shadow-[2px_2px_0_var(--world-shadow)] ${TIER_STYLES[project.tier]}`}
                      >
                        #{String(project.rank).padStart(2, "0")} · {project.tier}
                      </span>
                      <span className="absolute bottom-2 right-2 px-1.5 py-0.5 border border-shadow-pixel bg-bg/90 font-pixel text-[7px] text-ink">
                        {project.date.toUpperCase()}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col gap-3">
                      <div>
                        <h3 className="font-pixel text-xs text-ink leading-snug group-hover:text-accent transition-colors">
                          {project.title.toUpperCase()}
                        </h3>
                        <p className="font-mono text-[11px] text-cyan-pixel mt-1">
                          {project.subtitle}
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                        {project.summary}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {project.metrics.map((m) => (
                          <span
                            key={m}
                            className="px-2 py-0.5 border border-emerald-pixel/60 bg-emerald-pixel/10 font-pixel text-[7px] text-emerald-pixel"
                          >
                            {m}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-2 border-t-2 border-border-pixel/50">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-1.5 py-0.5 bg-surface-elevated border border-border-pixel text-[10px] font-mono text-ink-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="pt-2 mt-auto">
                        <PixelButton
                          href={project.github}
                          target="_blank"
                          variant="ghost"
                          size="sm"
                          className="w-full"
                          ariaLabel={`View ${project.title} repository on GitHub`}
                        >
                          <GitHubIcon className="w-3.5 h-3.5" />
                          <span>VIEW ON GITHUB</span>
                        </PixelButton>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
