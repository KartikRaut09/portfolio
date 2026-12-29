export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  bio: string | null;
}

export interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
}

export interface GitHubTelemetryData {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  languages: { name: string; count: number; pct: number }[];
  live: boolean;
}

const PINNED_ORDER = [
  "DeskMind---AI-Support-TAM-Portal",
  "Cloudedge",
  "Documentation-Analyzer-with-Intelligent-Crawling-Agent",
  "Voice-Enabled-RAG-System-HHG",
  "UrbanSense",
  "Aadhaar-pulse",
  "hhgoa-face-verification-blockchain",
  "FinSight-AI",
];

export async function fetchGitHubTelemetry(handle: string): Promise<GitHubTelemetryData> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "kartik-portfolio-app",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${handle}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(`https://api.github.com/users/${handle}/repos?per_page=100&sort=updated`, {
        headers,
        next: { revalidate: 3600 },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return { user: null, repos: [], languages: [], live: false };
    }

    const user = (await userRes.json()) as GitHubUser;
    const allRepos = (await reposRes.json()) as GitHubRepo[];
    const ownRepos = Array.isArray(allRepos) ? allRepos.filter((r) => !r.fork) : [];

    // Language breakdown across non-fork repos
    const counts = new Map<string, number>();
    for (const repo of ownRepos) {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
      }
    }
    const totalLangRepos = Array.from(counts.values()).reduce((sum, n) => sum + n, 0) || 1;
    const languages = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({
        name,
        count,
        pct: Math.round((count / totalLangRepos) * 100),
      }));

    // Show top 6 repos, prioritizing featured AI projects first
    const rankedRepos = ownRepos
      .slice()
      .sort((a, b) => {
        const ai = PINNED_ORDER.indexOf(a.name);
        const bi = PINNED_ORDER.indexOf(b.name);
        if (ai !== -1 && bi !== -1) return ai - bi;
        if (ai !== -1) return -1;
        if (bi !== -1) return 1;
        return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
      })
      .slice(0, 6);

    return { user, repos: rankedRepos, languages, live: true };
  } catch {
    return { user: null, repos: [], languages: [], live: false };
  }
}
