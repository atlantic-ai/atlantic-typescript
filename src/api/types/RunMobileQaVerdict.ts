import * as core from '../../core';

export const RunMobileQaVerdict = {
  Pass: 'pass',
  Fail: 'fail',
  Error: 'error',
  Skipped: 'skipped',
} as const;

export type RunMobileQaVerdict = (typeof RunMobileQaVerdict)[keyof typeof RunMobileQaVerdict];

export const runMobileQaVerdict = core.cast.identity<RunMobileQaVerdict>();
