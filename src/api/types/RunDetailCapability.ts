import * as core from '../../core';

export const RunDetailCapability = {
  Auto: 'auto',
  Low: 'low',
  Medium: 'medium',
  High: 'high',
  Max: 'max',
} as const;

export type RunDetailCapability = (typeof RunDetailCapability)[keyof typeof RunDetailCapability];

export const runDetailCapability = core.cast.identity<RunDetailCapability>();
