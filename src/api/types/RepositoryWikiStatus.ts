import * as core from '../../core';

export const RepositoryWikiStatus = {
  Idle: 'idle',
  Queued: 'queued',
  Generating: 'generating',
  Ready: 'ready',
  Failed: 'failed',
} as const;

export type RepositoryWikiStatus = (typeof RepositoryWikiStatus)[keyof typeof RepositoryWikiStatus];

export const repositoryWikiStatus = core.cast.identity<RepositoryWikiStatus>();
