import * as core from '../../core';

export const RunDetailStatus = {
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

export type RunDetailStatus = (typeof RunDetailStatus)[keyof typeof RunDetailStatus];

export const runDetailStatus = core.cast.identity<RunDetailStatus>();
