import * as core from '../../core';

export const SessionRunQaVerdict = {
  Pass: 'pass',
  Fail: 'fail',
  Inconclusive: 'inconclusive',
  Error: 'error',
  Skipped: 'skipped',
} as const;

export type SessionRunQaVerdict = (typeof SessionRunQaVerdict)[keyof typeof SessionRunQaVerdict];

export const sessionRunQaVerdict = core.cast.identity<SessionRunQaVerdict>();
