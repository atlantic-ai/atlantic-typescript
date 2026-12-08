import * as core from '../../../../core';

export const UpdateFactoryRuleDtoCapability = {
  Auto: 'auto',
  Low: 'low',
  Medium: 'medium',
  High: 'high',
  Max: 'max',
} as const;

export type UpdateFactoryRuleDtoCapability =
  (typeof UpdateFactoryRuleDtoCapability)[keyof typeof UpdateFactoryRuleDtoCapability];

export const updateFactoryRuleDtoCapability = core.cast.identity<UpdateFactoryRuleDtoCapability>();
