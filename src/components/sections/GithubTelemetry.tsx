import React from "react";
import { Star, GitFork, BookOpen, ExternalLink, Activity } from "lucide-react";
import { SectionBanner } from "@/components/ui/SectionBanner";
import { Reveal } from "@/components/ui/Reveal";
import { GitHubIcon } from "@/components/ui/PixelIcons";
import type { GitHubTelemetryData } from "@/lib/github";
import type { ProfileData } from "@/lib/content";

const LANG_COLORS = [
  "bg-accent",
  "bg-cyan-pixel",
  "bg-emerald-pixel",
  "bg-coral-pixel",
  "bg-ink-muted",
];

export function GithubTelemetry({
  data,
  profile,
}: {
  data: GitHubTelemetryData;
  profile: ProfileData;
}) {
  return (
    <section id="github" className="py-16 sm:py-24 w-full max-w-full overflow-x-clip scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <SectionBanner
            stage="STAGE 05 // LIVE TELEMETRY"
            title="GITHUB ACTIVITY"
            subtitle="Fetched server-side and cached hourly directly from github.com/KartikRaut09 — no client rate-limit issues."
            accent="cyan"
          />
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Profile Summary Card */}
          <Reveal direction="left" className="lg:col-span-4">
            <div className="pixel-panel p-6 flex flex-col gap-5 h-full">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 border-[3px] border-accent bg-bg-alt flex items-center justify-center shrink-0">
                <GitHubIcon className="w-8 h-8 text-accent" />
              </div>
              <div className="min-w-0">
                <div className="font-pixel text-xs text-ink truncate">
                  @{profile.handle}
                </div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-pixel mt-1">
                  <Activity className="w-3.5 h-3.5" />
                  <span>{data.live ? "LIVE SYNCED" : "DIRECT LINK"}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="pixel-panel-sm p-3 text-center">
                <div className="font-pixel text-lg text-cyan-pixel">
                  {data.user?.public_repos ?? 20}
                </div>
                <div className="text-[10px] font-mono text-ink-muted mt-1 uppercase">
                  Public Repos
                </div>
              </div>
              <div className="pixel-panel-sm p-3 text-center">
                <div className="font-pixel text-lg text-accent">
                  {data.languages.length || 5}
                </div>
                <div className="text-[10px] font-mono text-ink-muted mt-1 uppercase">
                  {data.user && data.user.followers > 0 ? "Languages" : "Core Stacks"}
                </div>
              </div>
            </div>

            {/* Language Bar */}
            {data.languages.length > 0 && (
              <div className="space-y-2.5">
                <div className="font-pixel text-[8px] text-ink-muted uppercase">
                  Top Languages
                </div>
                <div className="h-4 flex border-2 border-shadow-pixel overflow-hidden bg-bg-alt">
                  {data.languages.map((lang, idx) => (
                    <div
                      key={lang.name}
                      style={{ width: `${Math.max(lang.pct, 6)}%` }}
                      className={LANG_COLORS[idx % LANG_COLORS.length]}
                      title={`${lang.name}: ${lang.pct}%`}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-[11px] font-mono text-ink-muted">
                  {data.languages.map((lang, idx) => (
                    <span key={lang.name} className="inline-flex items-center gap-1.5">
                      <span
                        className={`w-2.5 h-2.5 inline-block ${LANG_COLORS[idx % LANG_COLORS.length]}`}
                      />
                      <span>
                        {lang.name} {lang.pct}%
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-btn bg-cyan-pixel text-[#09121a] px-4 py-2.5 font-pixel text-[9px] inline-flex items-center justify-center gap-2 mt-auto"
            >
              <GitHubIcon className="w-3.5 h-3.5" />
              <span>FOLLOW ON GITHUB</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            </div>
          </Reveal>

          {/* Live Repo Grid */}
          <Reveal direction="right" delay={100} className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full min-w-0">
            {data.live && data.repos.length > 0 ? (
              data.repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-panel pixel-panel-hover p-4 sm:p-5 flex flex-col gap-3 group min-w-0 max-w-full overflow-hidden"
                >
                  <div className="flex items-start justify-between gap-2 min-w-0">
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <BookOpen className="w-4 h-4 text-accent shrink-0" />
                      <h3 className="font-mono text-sm font-bold text-ink group-hover:text-accent transition-colors truncate min-w-0">
                        {repo.name}
                      </h3>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-ink-muted group-hover:text-cyan-pixel shrink-0 mt-0.5" />
                  </div>

                  <p className="text-xs text-ink-muted leading-relaxed line-clamp-2 flex-1">
                    {repo.description || "AI / ML engineering repository on GitHub."}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-ink-muted pt-2 border-t-2 border-border-pixel/50">
                    <div className="flex items-center gap-3">
                      {repo.language && (
                        <span className="inline-flex items-center gap-1 text-cyan-pixel">
                          <span className="w-2 h-2 bg-cyan-pixel inline-block" />
                          {repo.language}
                        </span>
                      )}
                      {repo.stargazers_count > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-accent" />
                          {repo.stargazers_count}
                        </span>
                      )}
                      {repo.forks_count > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="w-3.5 h-3.5" />
                          {repo.forks_count}
                        </span>
                      )}
                    </div>
                    <span>
                      {new Date(repo.pushed_at).toLocaleDateString("en-US", {
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </a>
              ))
            ) : (
              <div className="sm:col-span-2 pixel-panel p-8 flex flex-col items-center justify-center text-center gap-4">
                <GitHubIcon className="w-10 h-10 text-accent" />
                <p className="text-sm font-mono text-ink-muted max-w-md">
                  GitHub telemetry is temporarily unavailable right now — open my profile directly
                  to browse all public AI/ML repositories and recent commits.
                </p>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-btn bg-accent text-accent-ink px-4 py-2 font-pixel text-[9px] inline-flex items-center gap-2 max-w-full"
                >
                  <span>OPEN GITHUB</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
