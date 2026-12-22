import * as core from '../../core';

export const WorkAccessGrantAccess = {
  View: 'view',
  Edit: 'edit',
} as const;

export type WorkAccessGrantAccess =
  (typeof WorkAccessGrantAccess)[keyof typeof WorkAccessGrantAccess];

export const workAccessGrantAccess = core.cast.identity<WorkAccessGrantAccess>();
