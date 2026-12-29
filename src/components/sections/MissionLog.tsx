import React from "react";
import { Briefcase, MapPin, Calendar, ChevronRight } from "lucide-react";
import { SectionBanner } from "@/components/ui/SectionBanner";
import { Reveal } from "@/components/ui/Reveal";
import type { ExperienceItem } from "@/lib/content";

export function MissionLog({ experience }: { experience: ExperienceItem[] }) {
  return (
    <section id="experience" className="py-16 sm:py-24 w-full max-w-full overflow-x-clip scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <SectionBanner
            stage="STAGE 03 // MISSION LOG"
            title="EXPERIENCE"
            subtitle="Production engineering work building low-latency voice AI and cost-optimized routing systems."
            accent="emerald"
          />
        </Reveal>

        <div className="space-y-8">
          {experience.map((job, jobIdx) => (
            <Reveal key={job.id} delay={jobIdx * 100}>
              <article className="pixel-panel pixel-panel-hover p-6 sm:p-8 space-y-6">
              {/* Top Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-[3px] border-border-pixel pb-5">
                <div className="flex items-start gap-4">
                  <div className="pixel-panel-sm p-3 text-emerald-pixel shrink-0">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-pixel text-[9px] text-accent mb-1.5">
                      MAIN QUEST // {job.questName.toUpperCase()}
                    </div>
                    <h3 className="font-mono text-xl sm:text-2xl font-bold text-ink">
                      {job.role}
                    </h3>
                    <p className="text-sm sm:text-base font-mono text-cyan-pixel">
                      @ {job.company}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap md:flex-col md:items-end gap-2">
                  <span className="pixel-panel-sm px-3 py-1 font-pixel text-[9px] text-ink inline-flex items-center gap-1.5">
                    <Calendar className="w-3 h-3 text-accent" />
                    {job.startDate} – {job.endDate}
                  </span>
                  <span className="font-mono text-xs text-ink-muted inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-coral-pixel" />
                    {job.location}
                  </span>
                </div>
              </div>

              {/* Metric Stat Pills */}
              <div className="flex flex-wrap gap-2">
                {job.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="px-2.5 py-1 border-2 border-emerald-pixel bg-emerald-pixel/10 font-pixel text-[8px] sm:text-[9px] text-emerald-pixel"
                  >
                    ★ {metric}
                  </span>
                ))}
              </div>

              {/* Highlights */}
              <ul className="space-y-3">
                {job.highlights.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-ink leading-relaxed"
                  >
                    <ChevronRight className="w-4 h-4 text-accent shrink-0 mt-1" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
