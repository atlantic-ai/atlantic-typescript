import * as core from '../../core';

export const FactoryWorkGrantDtoAccess = {
  View: 'view',
  Edit: 'edit',
} as const;

export type FactoryWorkGrantDtoAccess =
  (typeof FactoryWorkGrantDtoAccess)[keyof typeof FactoryWorkGrantDtoAccess];

export const factoryWorkGrantDtoAccess = core.cast.identity<FactoryWorkGrantDtoAccess>();
