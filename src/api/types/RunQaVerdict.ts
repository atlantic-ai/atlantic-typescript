import * as core from '../../core';

export const RunQaVerdict = {
  Pass: 'pass',
  Fail: 'fail',
  Inconclusive: 'inconclusive',
  Error: 'error',
  Skipped: 'skipped',
} as const;

export type RunQaVerdict = (typeof RunQaVerdict)[keyof typeof RunQaVerdict];

export const runQaVerdict = core.cast.identity<RunQaVerdict>();
