import fs from "fs";
import path from "path";

export interface ProfileData {
  name: string;
  handle: string;
  level: number;
  email: string;
  location: string;
  availability: string;
  github: string;
  linkedin: string;
  huggingface: string;
  siteUrl: string;
  role: string;
  headline: string;
  summary: string;
  education: {
    university: string;
    location: string;
    degree: string;
    duration: string;
    cgpa: string;
    coursework: string[];
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  questName: string;
  metrics: string[];
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  icon: "code" | "sparkles" | "cpu" | "rocket" | "database";
  items: string[];
}

export interface ProjectItem {
  rank: number;
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  tier: "FLAGSHIP" | "CORE AI" | "APPLIED";
  featured: boolean;
  biome: string;
  image?: string;
  summary: string;
  highlights: string[];
  metrics: string[];
  technologies: string[];
  github: string;
  demo?: string;
  demoLabel?: string;
}

export interface AchievementItem {
  title: string;
  organization: string;
  year: string;
  tier: "gold" | "silver";
  description: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  badge: string;
}

const contentDir = path.join(process.cwd(), "content");

function readJson<T>(fileName: string): T {
  const filePath = path.join(contentDir, fileName);
  return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
}

export function getProfileData(): ProfileData {
  return readJson<ProfileData>("profile.json");
}

export function getExperienceData(): ExperienceItem[] {
  return readJson<ExperienceItem[]>("experience.json");
}

export function getSkillsData(): SkillGroup[] {
  return readJson<SkillGroup[]>("skills.json");
}

export function getAllProjects(): ProjectItem[] {
  return readJson<ProjectItem[]>("projects.json")
    .slice()
    .sort((a, b) => a.rank - b.rank)
    .slice(0, 8);
}

export function getAchievementsData(): AchievementItem[] {
  return readJson<AchievementItem[]>("achievements.json");
}

export function getCertificationsData(): CertificationItem[] {
  return readJson<CertificationItem[]>("certifications.json");
}
