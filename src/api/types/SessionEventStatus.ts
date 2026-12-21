import * as core from '../../core';

export const SessionEventStatus = {
  Running: 'running',
  Done: 'done',
  Failed: 'failed',
  Pending: 'pending',
  Approved: 'approved',
  Declined: 'declined',
  Queued: 'queued',
} as const;

export type SessionEventStatus = (typeof SessionEventStatus)[keyof typeof SessionEventStatus];

export const sessionEventStatus = core.cast.identity<SessionEventStatus>();
