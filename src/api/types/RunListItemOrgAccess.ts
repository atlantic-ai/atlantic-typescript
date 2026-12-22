import * as core from '../../core';

export const RunListItemOrgAccess = {
  View: 'view',
  Edit: 'edit',
} as const;

export type RunListItemOrgAccess = (typeof RunListItemOrgAccess)[keyof typeof RunListItemOrgAccess];

export const runListItemOrgAccess = core.cast.identity<RunListItemOrgAccess>();
