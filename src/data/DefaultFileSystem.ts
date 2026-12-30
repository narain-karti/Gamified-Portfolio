import type { FileSystemItem, ProjectData } from '@interfaces/types';
import { FLAGSHIP_PROJECTS } from './portfolio-data';
import { APP_IDS } from './appIds';

const generatedProjectFiles: Record<string, FileSystemItem> = {};

FLAGSHIP_PROJECTS.forEach((p) => {
  generatedProjectFiles[p.id] = {
    id: p.id,
    parentId: 'projects',
    name: `${p.number}_${p.title.replace(/\s+/g, '_')}.pdf`,
    type: 'file',
    appId: APP_IDS.PDF_VIEWER,
    content: {
      title: p.title,
      subtitle: p.subtitle,
      banner: p.image,
      skills: p.tags,
      description: `**Summary:** ${p.summary}\n\n**Problem:** ${p.problem}\n\n**Insight:** ${p.insight}\n\n**What I Learned:** ${p.whatILearned}`,
      link: p.githubUrl ?? p.liveUrl ?? p.pypiUrl ?? '',
    } as ProjectData,
  };
});

export const DEFAULT_FS: Record<string, FileSystemItem> = {
  desktop: {
    id: 'desktop',
    parentId: null,
    name: 'Desktop',
    type: 'folder',
  },
  projects: {
    id: 'projects',
    parentId: null,
    name: 'Projects',
    type: 'folder',
  },
  recycle_bin: {
    id: 'recycle_bin',
    parentId: null,
    name: 'Recycle Bin',
    type: 'folder',
  },
  virus_installer: {
    id: 'virus_installer',
    parentId: 'recycle_bin',
    name: 'hallucination.exe',
    type: 'file',
    appId: APP_IDS.FAKEPATH,
  },
  ...generatedProjectFiles,
};
