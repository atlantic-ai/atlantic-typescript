import * as core from '../../core';

export const RunVisibility = {
  Private: 'private',
  Groups: 'groups',
  Org: 'org',
} as const;

export type RunVisibility = (typeof RunVisibility)[keyof typeof RunVisibility];

export const runVisibility = core.cast.identity<RunVisibility>();
