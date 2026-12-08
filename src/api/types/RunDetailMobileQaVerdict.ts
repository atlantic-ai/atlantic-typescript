import * as core from '../../core';

export const RunDetailMobileQaVerdict = {
  Pass: 'pass',
  Fail: 'fail',
  Error: 'error',
  Skipped: 'skipped',
} as const;

export type RunDetailMobileQaVerdict =
  (typeof RunDetailMobileQaVerdict)[keyof typeof RunDetailMobileQaVerdict];

export const runDetailMobileQaVerdict = core.cast.identity<RunDetailMobileQaVerdict>();
