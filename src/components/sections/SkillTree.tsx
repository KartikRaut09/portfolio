"use client";

import React from "react";
import { Code2, Sparkles, Cpu, Rocket, Database } from "lucide-react";
import { SectionBanner } from "@/components/ui/SectionBanner";
import { Reveal } from "@/components/ui/Reveal";
import { useWorld } from "@/components/providers/WorldProvider";
import type { SkillGroup } from "@/lib/content";

const ICONS = {
  code: Code2,
  sparkles: Sparkles,
  cpu: Cpu,
  rocket: Rocket,
  database: Database,
};

const ACCENTS = [
  "text-accent border-accent",
  "text-cyan-pixel border-cyan-pixel",
  "text-coral-pixel border-coral-pixel",
  "text-emerald-pixel border-emerald-pixel",
  "text-accent border-accent",
];

export function SkillTree({ skills }: { skills: SkillGroup[] }) {
  const { playSfx } = useWorld();

  return (
    <section
      id="skills"
      className="py-16 sm:py-24 w-full max-w-full overflow-x-clip bg-bg-alt border-y-[4px] border-border-pixel scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <SectionBanner
            stage="STAGE 02 // INVENTORY"
            title="SKILL TREE"
            subtitle="Equipped languages, GenAI frameworks, ML fundamentals, and production delivery tools."
            accent="amber"
          />
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, idx) => {
            const Icon = ICONS[group.icon] ?? Code2;
            const accent = ACCENTS[idx % ACCENTS.length];
            return (
              <Reveal key={group.id} delay={idx * 75}>
                <div
                  onMouseEnter={() => playSfx("hover")}
                  className="pixel-panel pixel-panel-hover p-5 flex flex-col gap-4 h-full"
                >
                  <div className="flex items-center justify-between border-b-2 border-border-pixel pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className={`pixel-panel-sm p-2 ${accent}`}>
                        <Icon className="w-4 h-4" />
                      </span>
                      <h3 className="font-pixel text-[11px] text-ink uppercase">{group.category}</h3>
                    </div>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {group.items.length}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="pixel-panel-sm px-2.5 py-1.5 text-xs font-mono text-ink hover:border-accent hover:text-accent hover:-translate-y-0.5 transition-all cursor-default"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
