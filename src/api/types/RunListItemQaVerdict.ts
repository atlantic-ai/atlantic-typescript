import * as core from '../../core';

export const RunListItemQaVerdict = {
  Pass: 'pass',
  Fail: 'fail',
  Inconclusive: 'inconclusive',
  Error: 'error',
  Skipped: 'skipped',
} as const;

export type RunListItemQaVerdict = (typeof RunListItemQaVerdict)[keyof typeof RunListItemQaVerdict];

export const runListItemQaVerdict = core.cast.identity<RunListItemQaVerdict>();
