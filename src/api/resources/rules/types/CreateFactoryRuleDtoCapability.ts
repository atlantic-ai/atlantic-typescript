import * as core from '../../../../core';

export const CreateFactoryRuleDtoCapability = {
  Auto: 'auto',
  Low: 'low',
  Medium: 'medium',
  High: 'high',
  Max: 'max',
} as const;

export type CreateFactoryRuleDtoCapability =
  (typeof CreateFactoryRuleDtoCapability)[keyof typeof CreateFactoryRuleDtoCapability];

export const createFactoryRuleDtoCapability = core.cast.identity<CreateFactoryRuleDtoCapability>();
