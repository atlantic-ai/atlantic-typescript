import * as core from '../../core';

export const RepositoryWikiJobStatus = {
  Queued: 'queued',
  Running: 'running',
  Completed: 'completed',
  Failed: 'failed',
} as const;

export type RepositoryWikiJobStatus =
  (typeof RepositoryWikiJobStatus)[keyof typeof RepositoryWikiJobStatus];

export const repositoryWikiJobStatus = core.cast.identity<RepositoryWikiJobStatus>();
