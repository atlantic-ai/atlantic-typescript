import * as core from '../../core';

export const RunDetailVisibility = {
  Private: 'private',
  Groups: 'groups',
  Org: 'org',
} as const;

export type RunDetailVisibility = (typeof RunDetailVisibility)[keyof typeof RunDetailVisibility];

export const runDetailVisibility = core.cast.identity<RunDetailVisibility>();
