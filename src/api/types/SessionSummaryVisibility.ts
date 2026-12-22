import * as core from '../../core';

export const SessionSummaryVisibility = {
  Private: 'private',
  Groups: 'groups',
  Org: 'org',
} as const;

export type SessionSummaryVisibility =
  (typeof SessionSummaryVisibility)[keyof typeof SessionSummaryVisibility];

export const sessionSummaryVisibility = core.cast.identity<SessionSummaryVisibility>();
