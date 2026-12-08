import * as core from '../../core';

export const SessionSummaryCapability = {
  Auto: 'auto',
  Low: 'low',
  Medium: 'medium',
  High: 'high',
  Max: 'max',
} as const;

export type SessionSummaryCapability =
  (typeof SessionSummaryCapability)[keyof typeof SessionSummaryCapability];

export const sessionSummaryCapability = core.cast.identity<SessionSummaryCapability>();
