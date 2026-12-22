import * as core from '../../core';

export const FactoryWorkGrantDtoPrincipalType = {
  User: 'user',
  Group: 'group',
} as const;

export type FactoryWorkGrantDtoPrincipalType =
  (typeof FactoryWorkGrantDtoPrincipalType)[keyof typeof FactoryWorkGrantDtoPrincipalType];

export const factoryWorkGrantDtoPrincipalType =
  core.cast.identity<FactoryWorkGrantDtoPrincipalType>();
