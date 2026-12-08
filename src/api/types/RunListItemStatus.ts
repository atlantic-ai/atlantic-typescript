import * as core from '../../core';

export const RunListItemStatus = {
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

export type RunListItemStatus = (typeof RunListItemStatus)[keyof typeof RunListItemStatus];

export const runListItemStatus = core.cast.identity<RunListItemStatus>();
