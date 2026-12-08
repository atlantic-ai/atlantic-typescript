import * as core from '../../../../core';

export const StartFactorySessionDtoCapability = {
  Auto: 'auto',
  Low: 'low',
  Medium: 'medium',
  High: 'high',
  Max: 'max',
} as const;

export type StartFactorySessionDtoCapability =
  (typeof StartFactorySessionDtoCapability)[keyof typeof StartFactorySessionDtoCapability];

export const startFactorySessionDtoCapability =
  core.cast.identity<StartFactorySessionDtoCapability>();
