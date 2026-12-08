import * as core from '../../../../core';

export const UpdateFactorySessionDtoCapability = {
  Auto: 'auto',
  Low: 'low',
  Medium: 'medium',
  High: 'high',
  Max: 'max',
} as const;

export type UpdateFactorySessionDtoCapability =
  (typeof UpdateFactorySessionDtoCapability)[keyof typeof UpdateFactorySessionDtoCapability];

export const updateFactorySessionDtoCapability =
  core.cast.identity<UpdateFactorySessionDtoCapability>();
