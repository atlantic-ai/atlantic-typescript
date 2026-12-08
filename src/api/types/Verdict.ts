import * as core from '../../core';

export const Verdict = {
  Pass: 'pass',
  Fail: 'fail',
  Error: 'error',
  NotReady: 'not_ready',
} as const;

export type Verdict = (typeof Verdict)[keyof typeof Verdict];

export const verdict = core.cast.identity<Verdict>();
