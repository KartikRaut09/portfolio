import React from "react";
import { HudBar } from "@/components/layout/HudBar";
import { Footer } from "@/components/layout/Footer";
import { AmbientSky } from "@/components/ui/AmbientSky";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { HeroWorld } from "@/components/sections/HeroWorld";
import { CharacterSheet } from "@/components/sections/CharacterSheet";
import { SkillTree } from "@/components/sections/SkillTree";
import { MissionLog } from "@/components/sections/MissionLog";
import { QuestBoard } from "@/components/sections/QuestBoard";
import { GithubTelemetry } from "@/components/sections/GithubTelemetry";
import { TrophyRoom } from "@/components/sections/TrophyRoom";
import { ContactPortal } from "@/components/sections/ContactPortal";
import {
  getProfileData,
  getExperienceData,
  getSkillsData,
  getAllProjects,
  getAchievementsData,
  getCertificationsData,
} from "@/lib/content";
import { fetchGitHubTelemetry } from "@/lib/github";

export default async function Home() {
  const profile = getProfileData();
  const experience = getExperienceData();
  const skills = getSkillsData();
  const projects = getAllProjects();
  const achievements = getAchievementsData();
  const certifications = getCertificationsData();
  const github = await fetchGitHubTelemetry(profile.handle);
  const repoCount = github.user?.public_repos ?? 20;

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col relative">
      <AmbientSky />
      <HudBar profile={profile} />

      <main className="flex-1 w-full max-w-full overflow-x-clip relative z-10">
        <HeroWorld
          profile={profile}
          repoCount={repoCount}
          projectCount={projects.length}
        />
        <CharacterSheet profile={profile} />
        <SkillTree skills={skills} />
        <MissionLog experience={experience} />
        <QuestBoard projects={projects} />
        <GithubTelemetry data={github} profile={profile} />
        <TrophyRoom achievements={achievements} certifications={certifications} />
        <ContactPortal profile={profile} repoCount={repoCount} />
      </main>

      <Footer profile={profile} />
      <ScrollToTop />
    </div>
  );
}
