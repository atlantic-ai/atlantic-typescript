import * as core from '../../core';

export const RepositoryWikiStateStatus = {
  Idle: 'idle',
  Queued: 'queued',
  Generating: 'generating',
  Ready: 'ready',
  Failed: 'failed',
} as const;

export type RepositoryWikiStateStatus =
  (typeof RepositoryWikiStateStatus)[keyof typeof RepositoryWikiStateStatus];

export const repositoryWikiStateStatus = core.cast.identity<RepositoryWikiStateStatus>();
