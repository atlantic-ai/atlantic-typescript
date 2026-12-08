import * as core from '../../core';

export const SessionSummaryAutonomy = {
  Ask: 'ask',
  Auto: 'auto',
} as const;

export type SessionSummaryAutonomy =
  (typeof SessionSummaryAutonomy)[keyof typeof SessionSummaryAutonomy];

export const sessionSummaryAutonomy = core.cast.identity<SessionSummaryAutonomy>();
