export interface GithubProfile {
  login: string;
  name: string;
  bio: string;
  company: string | null;
  location: string;
  publicRepos: number;
  followers: number;
  createdAt: string;
  updatedAt: string;
  htmlUrl: string;
}

export interface GithubRepository {
  name: string;
  description: string | null;
  htmlUrl: string;
  language: string | null;
  updatedAt: string;
  pushedAt: string | null;
}

export interface GithubData {
  generatedAt: string;
  profile: GithubProfile;
  recurringLanguages: string[];
  latestRepositories: GithubRepository[];
  verifiedDemos: number;
}
