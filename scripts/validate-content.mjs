import fs from "fs";
import path from "path";

const contentDir = path.join(process.cwd(), "content");
const requiredFiles = [
  "profile.json",
  "experience.json",
  "skills.json",
  "projects.json",
  "achievements.json",
  "certifications.json",
];

let failed = false;

for (const file of requiredFiles) {
  const fullPath = path.join(contentDir, file);
  if (!fs.existsSync(fullPath)) {
    console.error(`Missing content file: ${file}`);
    failed = true;
    continue;
  }
  try {
    const data = JSON.parse(fs.readFileSync(fullPath, "utf8"));
    if (file === "profile.json") {
      for (const key of ["name", "email", "github", "linkedin", "education"]) {
        if (!data[key]) throw new Error(`Missing profile.${key}`);
      }
      if ("phone" in data) {
        throw new Error("Privacy check failed: phone must not be stored in public profile.json");
      }
    }
    if (file === "projects.json") {
      if (!Array.isArray(data) || data.length === 0 || data.length > 8) {
        throw new Error(`projects.json must contain 1..8 items (got ${data.length})`);
      }
      for (const p of data) {
        if (!p.title || !p.github?.startsWith("https://github.com/KartikRaut09/")) {
          throw new Error(`Invalid project entry: ${p.title}`);
        }
      }
    }
    console.log(`OK ${file}`);
  } catch (err) {
    console.error(`Invalid ${file}: ${err.message}`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log("All content checks passed.");
