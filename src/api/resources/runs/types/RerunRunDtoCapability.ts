import * as core from '../../../../core';

export const RerunRunDtoCapability = {
  Auto: 'auto',
  Low: 'low',
  Medium: 'medium',
  High: 'high',
  Max: 'max',
} as const;

export type RerunRunDtoCapability =
  (typeof RerunRunDtoCapability)[keyof typeof RerunRunDtoCapability];

export const rerunRunDtoCapability = core.cast.identity<RerunRunDtoCapability>();
