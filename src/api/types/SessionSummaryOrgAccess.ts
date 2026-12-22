import * as core from '../../core';

export const SessionSummaryOrgAccess = {
  View: 'view',
  Edit: 'edit',
} as const;

export type SessionSummaryOrgAccess =
  (typeof SessionSummaryOrgAccess)[keyof typeof SessionSummaryOrgAccess];

export const sessionSummaryOrgAccess = core.cast.identity<SessionSummaryOrgAccess>();
