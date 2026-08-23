import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const username = process.env.GITHUB_USERNAME || 'LFelipeRamos';
const outputPath = resolve('src/data/github.generated.json');
const token = process.env.GITHUB_TOKEN;

const headers = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function githubJson(path) {
  const response = await fetch(`https://api.github.com/${path}`, { headers });

  if (!response.ok) {
    throw new Error(`GitHub API ${response.status} em ${path}`);
  }

  return response.json();
}

async function responseIsOk(url) {
  try {
    const response = await fetch(url, { method: 'GET', redirect: 'follow' });
    return response.ok;
  } catch {
    return false;
  }
}

function candidateUrls(readme) {
  return (
    readme.match(
      /https?:\/\/[a-z0-9.-]+\.(?:vercel\.app|netlify\.app|pages\.dev|github\.io)/gi,
    ) || []
  );
}

const [profile, repositories] = await Promise.all([
  githubJson(`users/${username}`),
  githubJson(`users/${username}/repos?per_page=100&sort=updated`),
]);

const publicRepositories = repositories.filter((repository) => !repository.private);
const languageMaps = await Promise.all(
  publicRepositories.map(async (repository) => {
    try {
      return await githubJson(`repos/${username}/${repository.name}/languages`);
    } catch {
      return {};
    }
  }),
);
const languageTotals = new Map();

for (const languageMap of languageMaps) {
  for (const [language, bytes] of Object.entries(languageMap)) {
    languageTotals.set(language, (languageTotals.get(language) || 0) + bytes);
  }
}

const recurringLanguages = [...languageTotals.entries()]
  .sort(([, bytesA], [, bytesB]) => bytesB - bytesA)
  .slice(0, 6)
  .map(([language]) => language);

const repositoriesWithReadmes = await Promise.all(
  publicRepositories.map(async (repository) => {
    try {
      const readme = await githubJson(`repos/${username}/${repository.name}/readme`);
      const content = Buffer.from(readme.content, 'base64').toString('utf8');
      return { repository, urls: candidateUrls(content) };
    } catch {
      return { repository, urls: [] };
    }
  }),
);

const demoCandidates = [
  ...publicRepositories.map((repository) => repository.homepage).filter(Boolean),
  ...repositoriesWithReadmes.flatMap(({ urls }) => urls),
];
const verifiedDemos = (
  await Promise.all([...new Set(demoCandidates)].map(responseIsOk))
).filter(Boolean).length;

const generatedData = {
  generatedAt: new Date().toISOString(),
  profile: {
    login: profile.login,
    name: profile.name,
    bio: profile.bio,
    company: profile.company,
    location: profile.location,
    publicRepos: profile.public_repos,
    followers: profile.followers,
    createdAt: profile.created_at,
    updatedAt: profile.updated_at,
    htmlUrl: profile.html_url,
  },
  recurringLanguages,
  latestRepositories: publicRepositories.slice(0, 3).map((repository) => ({
    name: repository.name,
    description: repository.description,
    htmlUrl: repository.html_url,
    language: repository.language,
    updatedAt: repository.updated_at,
    pushedAt: repository.pushed_at,
  })),
  verifiedDemos,
};

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, `${JSON.stringify(generatedData, null, 2)}\n`);
console.log(`Dados públicos de ${username} atualizados em ${outputPath}`);
