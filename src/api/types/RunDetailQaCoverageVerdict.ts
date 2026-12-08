import * as core from '../../core';

export const RunDetailQaCoverageVerdict = {
  Pass: 'pass',
  Fail: 'fail',
  Error: 'error',
  NotReady: 'not_ready',
} as const;

export type RunDetailQaCoverageVerdict =
  (typeof RunDetailQaCoverageVerdict)[keyof typeof RunDetailQaCoverageVerdict];

export const runDetailQaCoverageVerdict = core.cast.identity<RunDetailQaCoverageVerdict>();
