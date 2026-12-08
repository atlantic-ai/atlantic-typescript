import * as core from '../../core';

export const RepositoryWikiListItemStatus = {
  Idle: 'idle',
  Queued: 'queued',
  Generating: 'generating',
  Ready: 'ready',
  Failed: 'failed',
} as const;

export type RepositoryWikiListItemStatus =
  (typeof RepositoryWikiListItemStatus)[keyof typeof RepositoryWikiListItemStatus];

export const repositoryWikiListItemStatus = core.cast.identity<RepositoryWikiListItemStatus>();
