import * as core from '../../core';

export const RepositoryWikiListItemJobStatus = {
  Queued: 'queued',
  Running: 'running',
  Completed: 'completed',
  Failed: 'failed',
} as const;

export type RepositoryWikiListItemJobStatus =
  (typeof RepositoryWikiListItemJobStatus)[keyof typeof RepositoryWikiListItemJobStatus];

export const repositoryWikiListItemJobStatus =
  core.cast.identity<RepositoryWikiListItemJobStatus>();
