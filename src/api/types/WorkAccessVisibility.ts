import * as core from '../../core';

export const WorkAccessVisibility = {
  Private: 'private',
  Groups: 'groups',
  Org: 'org',
} as const;

export type WorkAccessVisibility = (typeof WorkAccessVisibility)[keyof typeof WorkAccessVisibility];

export const workAccessVisibility = core.cast.identity<WorkAccessVisibility>();
