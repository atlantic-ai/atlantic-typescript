import * as core from '../../core';

export const WorkAccessOrgAccess = {
  View: 'view',
  Edit: 'edit',
} as const;

export type WorkAccessOrgAccess = (typeof WorkAccessOrgAccess)[keyof typeof WorkAccessOrgAccess];

export const workAccessOrgAccess = core.cast.identity<WorkAccessOrgAccess>();
