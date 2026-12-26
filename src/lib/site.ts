import { getCollection } from 'astro:content';

export type DocVersion = 'v2' | 'v1';

export const repository = 'https://github.com/At-PetAdmin/At-Pet';
export const websiteRepository = 'https://github.com/At-PetAdmin/At-Pet_Website';
export const editUrl = (filePath: string) => `${websiteRepository}/edit/main/${filePath.replace(/^\/+/, '')}`;
export const sections = ['开始使用', '桌宠指南', 'Agent 与开发'] as const;
export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path = '') => `${base}/${path.replace(/^\//, '')}`;
export const docUrl = (id: string, version: DocVersion = 'v2') =>
  url(version === 'v1' ? `docs/v1/${id}/` : `docs/${id}/`);
export const docsSourcePath = (id: string, version: DocVersion = 'v2') =>
  version === 'v1' ? `src/content/docs-v1/${id}.md` : `src/content/docs/${id}.md`;
export const getDocs = async (version: DocVersion = 'v2') =>
  (await getCollection(version === 'v1' ? 'docsV1' : 'docs')).sort((a, b) => a.data.order - b.data.order);
