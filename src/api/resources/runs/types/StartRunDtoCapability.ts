import * as core from '../../../../core';

export const StartRunDtoCapability = {
  Auto: 'auto',
  Low: 'low',
  Medium: 'medium',
  High: 'high',
  Max: 'max',
} as const;

export type StartRunDtoCapability =
  (typeof StartRunDtoCapability)[keyof typeof StartRunDtoCapability];

export const startRunDtoCapability = core.cast.identity<StartRunDtoCapability>();
