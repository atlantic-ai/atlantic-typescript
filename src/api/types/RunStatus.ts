import * as core from '../../core';

export const RunStatus = {
  Queued: 'queued',
  Running: 'running',
  Succeeded: 'succeeded',
  Partial: 'partial',
  Failed: 'failed',
  Cancelled: 'cancelled',
  Duplicate: 'duplicate',
  Proposed: 'proposed',
  Rejected: 'rejected',
  Expired: 'expired',
  NothingToDo: 'nothing_to_do',
} as const;

export type RunStatus = (typeof RunStatus)[keyof typeof RunStatus];

export const runStatus = core.cast.identity<RunStatus>();
