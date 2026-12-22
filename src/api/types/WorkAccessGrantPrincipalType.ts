import * as core from '../../core';

export const WorkAccessGrantPrincipalType = {
  User: 'user',
  Group: 'group',
} as const;

export type WorkAccessGrantPrincipalType =
  (typeof WorkAccessGrantPrincipalType)[keyof typeof WorkAccessGrantPrincipalType];

export const workAccessGrantPrincipalType = core.cast.identity<WorkAccessGrantPrincipalType>();
