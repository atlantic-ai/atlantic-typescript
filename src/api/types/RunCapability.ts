import * as core from '../../core';

export const RunCapability = {
  Auto: 'auto',
  Low: 'low',
  Medium: 'medium',
  High: 'high',
  Max: 'max',
} as const;

export type RunCapability = (typeof RunCapability)[keyof typeof RunCapability];

export const runCapability = core.cast.identity<RunCapability>();
