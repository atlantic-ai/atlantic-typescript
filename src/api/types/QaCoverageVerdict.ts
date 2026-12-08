import * as core from '../../core';

export const QaCoverageVerdict = {
  Pass: 'pass',
  Fail: 'fail',
  Error: 'error',
  NotReady: 'not_ready',
} as const;

export type QaCoverageVerdict = (typeof QaCoverageVerdict)[keyof typeof QaCoverageVerdict];

export const qaCoverageVerdict = core.cast.identity<QaCoverageVerdict>();
