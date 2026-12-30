import { FLAGSHIP_PROJECTS, OTHER_REPOS, type WorkProject } from './portfolio-data';

export interface MemoryCardData {
  id: string;
  title: string;
  size: string;
  image?: string;
  imageWebP?: string;
  color: string;
  type: 'game' | 'data' | 'config' | 'corrupt' | 'empty';
  description?: string;
  tags?: string[];
  github?: string;
  linkToPlay?: string;
  linkToCode?: string;
  language?: string;
  baseId?: string;
  project?: WorkProject;
  badge?: string;
  year?: string;
  status?: string;
}

const CATEGORY_COLORS: Record<WorkProject['category'], string> = {
  GAMES: '#f59e0b',
  DATA_ENGINE: '#10b981',
  VISION: '#38bdf8',
  AGENTS: '#f59e0b',
  AI_ML: '#34d399',
  SPACE: '#a78bfa',
  FULL_STACK: '#fb923c',
};

const toCard = (p: WorkProject): MemoryCardData => ({
  id: p.id,
  baseId: p.id,
  title: `${p.category === 'GAMES' ? '🎮 ' : ''}${p.title}`,
  size: p.metrics[0]?.value ?? p.year,
  image: p.image,
  color: CATEGORY_COLORS[p.category] ?? '#34d399',
  type: p.category === 'GAMES' ? 'game' : 'data',
  description: p.summary,
  tags: p.tags,
  github: p.githubUrl,
  linkToCode: p.githubUrl ?? p.liveUrl ?? p.pypiUrl,
  linkToPlay: p.liveUrl ?? p.pypiUrl ?? p.githubUrl,
  language: 'en',
  project: p,
  badge: p.badge,
  year: p.year,
  status: p.status,
});

// Put Game projects right at the front of the N-Station 2 Game Console Vault!
const gameCards = FLAGSHIP_PROJECTS.filter((p) => p.category === 'GAMES').map(toCard);
const otherFlagshipCards = FLAGSHIP_PROJECTS.filter((p) => p.category !== 'GAMES').map(toCard);

const repoCards: MemoryCardData[] = OTHER_REPOS.slice(0, 6).map((repo, idx) => ({
  id: `repo-${idx}`,
  baseId: `repo-${idx}`,
  title: repo.name,
  size: 'OPEN SRC',
  image: idx === 0 ? '/images/walkthrough_showcase.jpg' : '/images/hardware_lab.jpg',
  color: '#64748b',
  type: 'config',
  description: repo.desc,
  tags: repo.tech,
  github: repo.url,
  linkToCode: repo.url,
  linkToPlay: repo.url,
  language: 'en',
  status: 'Shipped Build',
}));

const emptyCard: MemoryCardData = {
  id: 'next-build',
  baseId: 'next-build',
  title: 'EMPTY SLOT — NEXT BUILD',
  size: 'OPEN',
  color: '#334155',
  type: 'empty',
  description: 'Working on an ambitious AI/systems or game idea? Reach Narain to fill this memory slot.',
  tags: ['Collab', 'Games', 'AI/ML'],
  language: 'en',
};

export const MEMORY_CARDS: MemoryCardData[] = [...gameCards, ...otherFlagshipCards, ...repoCards, emptyCard];

export const getMemoryCardImage = (card: MemoryCardData) => {
  return card.image ?? '/images/hardware_lab.jpg';
};
