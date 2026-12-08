import * as core from '../../core';

export const SessionRunStatus = {
  Queued: 'queued',
  Running: 'running',
  Succeeded: 'succeeded',
  Partial: 'partial',
  Failed: 'failed',
  Cancelled: 'cancelled',
  Duplicate: 'duplicate',
  NothingToDo: 'nothing_to_do',
} as const;

export type SessionRunStatus = (typeof SessionRunStatus)[keyof typeof SessionRunStatus];

export const sessionRunStatus = core.cast.identity<SessionRunStatus>();
