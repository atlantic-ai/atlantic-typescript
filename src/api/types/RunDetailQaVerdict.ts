import * as core from '../../core';

export const RunDetailQaVerdict = {
  Pass: 'pass',
  Fail: 'fail',
  Inconclusive: 'inconclusive',
  Error: 'error',
  Skipped: 'skipped',
} as const;

export type RunDetailQaVerdict = (typeof RunDetailQaVerdict)[keyof typeof RunDetailQaVerdict];

export const runDetailQaVerdict = core.cast.identity<RunDetailQaVerdict>();
