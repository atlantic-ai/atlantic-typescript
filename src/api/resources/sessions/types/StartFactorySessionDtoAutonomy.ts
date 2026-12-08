import * as core from '../../../../core';

export const StartFactorySessionDtoAutonomy = {
  Ask: 'ask',
  Auto: 'auto',
} as const;

export type StartFactorySessionDtoAutonomy =
  (typeof StartFactorySessionDtoAutonomy)[keyof typeof StartFactorySessionDtoAutonomy];

export const startFactorySessionDtoAutonomy = core.cast.identity<StartFactorySessionDtoAutonomy>();
