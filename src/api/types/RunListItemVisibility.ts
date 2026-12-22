import * as core from '../../core';

export const RunListItemVisibility = {
  Private: 'private',
  Groups: 'groups',
  Org: 'org',
} as const;

export type RunListItemVisibility =
  (typeof RunListItemVisibility)[keyof typeof RunListItemVisibility];

export const runListItemVisibility = core.cast.identity<RunListItemVisibility>();
