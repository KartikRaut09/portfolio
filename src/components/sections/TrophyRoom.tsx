import React from "react";
import { Trophy, Award, BadgeCheck } from "lucide-react";
import { SectionBanner } from "@/components/ui/SectionBanner";
import { Reveal } from "@/components/ui/Reveal";
import type { AchievementItem, CertificationItem } from "@/lib/content";

export function TrophyRoom({
  achievements,
  certifications,
}: {
  achievements: AchievementItem[];
  certifications: CertificationItem[];
}) {
  return (
    <section
      id="achievements"
      className="py-16 sm:py-24 w-full max-w-full overflow-x-clip bg-bg-alt border-y-[4px] border-border-pixel scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <Reveal>
          <SectionBanner
            stage="STAGE 06 // TROPHY ROOM"
            title="ACHIEVEMENTS & CERTS"
            subtitle="Hackathon finishes, builder competitions, and verified developer certifications."
            accent="amber"
          />
        </Reveal>

        {/* Achievements */}
        <div className="grid md:grid-cols-3 gap-6">
          {achievements.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 90}>
              <article className="pixel-panel pixel-panel-hover p-6 flex flex-col gap-3 h-full">
              <div className="flex items-center justify-between">
                <div
                  className={`pixel-panel-sm p-2.5 ${
                    item.tier === "gold" ? "text-accent" : "text-cyan-pixel"
                  }`}
                >
                  <Trophy className="w-5 h-5" />
                </div>
                <span className="font-pixel text-[9px] text-ink-muted">{item.year}</span>
              </div>

              <h3 className="font-mono text-base font-bold text-ink leading-snug">
                {item.title}
              </h3>
              <p className="font-pixel text-[8px] text-emerald-pixel uppercase">
                {item.organization}
              </p>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                {item.description}
              </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Certifications Shelf */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Award className="w-4 h-4 text-cyan-pixel" />
            <h3 className="font-pixel text-[11px] text-cyan-pixel uppercase">
              CERTIFICATIONS
            </h3>
            <span className="h-[2px] flex-1 bg-border-pixel/60" />
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {certifications.map((cert, idx) => (
              <Reveal key={cert.title} delay={idx * 90}>
                <div className="pixel-panel pixel-panel-hover p-5 flex items-center gap-4 h-full">
                <div className="pixel-panel-sm p-3 text-emerald-pixel shrink-0">
                  <BadgeCheck className="w-6 h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 bg-accent/15 border border-accent font-pixel text-[7px] text-accent">
                      {cert.badge}
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted">{cert.date}</span>
                  </div>
                  <h4 className="font-mono text-sm sm:text-base font-bold text-ink">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-ink-muted">{cert.issuer}</p>
                </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
