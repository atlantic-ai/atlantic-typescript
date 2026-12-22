import * as core from '../../core';

export const SessionOrgAccess = {
  View: 'view',
  Edit: 'edit',
} as const;

export type SessionOrgAccess = (typeof SessionOrgAccess)[keyof typeof SessionOrgAccess];

export const sessionOrgAccess = core.cast.identity<SessionOrgAccess>();
