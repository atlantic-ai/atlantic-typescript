import * as core from '../../core';

export const RunOrgAccess = {
  View: 'view',
  Edit: 'edit',
} as const;

export type RunOrgAccess = (typeof RunOrgAccess)[keyof typeof RunOrgAccess];

export const runOrgAccess = core.cast.identity<RunOrgAccess>();
