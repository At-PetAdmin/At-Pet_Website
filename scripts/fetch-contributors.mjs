import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const outputPath = fileURLToPath(new URL('../src/data/contributors.json', import.meta.url));
const repositories = [
  {
    id: 'core',
    label: 'At-Pet 母项目',
    repo: 'At-PetAdmin/At-Pet',
    url: 'https://github.com/At-PetAdmin/At-Pet',
  },
  {
    id: 'website',
    label: 'At-Pet_Website 文档站',
    repo: 'At-PetAdmin/At-Pet_Website',
    url: 'https://github.com/At-PetAdmin/At-Pet_Website',
  },
];

async function readExisting() {
  try {
    const raw = await readFile(outputPath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return { updatedAt: null, repositories: [] };
  }
}

function nextLink(linkHeader) {
  if (!linkHeader) return null;
  const match = linkHeader.match(/<([^>]+)>;\s*rel="next"/);
  return match ? match[1] : null;
}

async function fetchRepoContributors(repo) {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'at-pet-website-contributors-sync',
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const collected = [];
  let endpoint = `https://api.github.com/repos/${repo}/contributors?per_page=100`;
  for (let page = 0; page < 10 && endpoint; page++) {
    const response = await fetch(endpoint, {
      headers,
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      throw new Error(`GitHub API ${response.status} for ${repo}`);
    }
    const items = await response.json();
    if (!Array.isArray(items)) {
      throw new Error(`Unexpected payload for ${repo}`);
    }
    collected.push(...items);
    endpoint = nextLink(response.headers.get('link'));
  }

  return collected
    .filter(item => item && item.login && item.type !== 'Bot' && !/\[bot\]$/i.test(item.login))
    .map(item => ({
      login: String(item.login),
      avatarUrl: String(item.avatar_url || ''),
      profileUrl: String(item.html_url || `https://github.com/${item.login}`),
      contributions: Number(item.contributions) || 0,
    }))
    .sort((a, b) => b.contributions - a.contributions || a.login.localeCompare(b.login));
}

async function main() {
  const existing = await readExisting();
  if (process.env.SKIP_CONTRIBUTOR_FETCH === '1') {
    console.log('Skipping contributor fetch (SKIP_CONTRIBUTOR_FETCH=1).');
    return;
  }

  const previousByRepo = new Map(
    (existing.repositories || []).map(entry => [entry.repo, entry.contributors || []]),
  );

  let anyUpdated = false;
  const nextRepositories = [];

  for (const meta of repositories) {
    try {
      const contributors = await fetchRepoContributors(meta.repo);
      nextRepositories.push({ ...meta, contributors });
      anyUpdated = true;
      console.log(`Fetched ${contributors.length} contributor(s) for ${meta.repo}.`);
    } catch (error) {
      const fallback = previousByRepo.get(meta.repo) || [];
      nextRepositories.push({ ...meta, contributors: fallback });
      console.warn(`Warning: failed to fetch ${meta.repo} (${error.message}); keeping ${fallback.length} cached contributor(s).`);
    }
  }

  const snapshot = {
    updatedAt: anyUpdated ? new Date().toISOString() : (existing.updatedAt || null),
    repositories: nextRepositories,
  };

  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
}

await main();
