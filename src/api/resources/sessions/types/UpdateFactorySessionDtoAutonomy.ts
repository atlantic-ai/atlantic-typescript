import * as core from '../../../../core';

export const UpdateFactorySessionDtoAutonomy = {
  Ask: 'ask',
  Auto: 'auto',
} as const;

export type UpdateFactorySessionDtoAutonomy =
  (typeof UpdateFactorySessionDtoAutonomy)[keyof typeof UpdateFactorySessionDtoAutonomy];

export const updateFactorySessionDtoAutonomy =
  core.cast.identity<UpdateFactorySessionDtoAutonomy>();
