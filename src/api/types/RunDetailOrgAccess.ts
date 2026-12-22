import * as core from '../../core';

export const RunDetailOrgAccess = {
  View: 'view',
  Edit: 'edit',
} as const;

export type RunDetailOrgAccess = (typeof RunDetailOrgAccess)[keyof typeof RunDetailOrgAccess];

export const runDetailOrgAccess = core.cast.identity<RunDetailOrgAccess>();
