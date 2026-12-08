import * as core from '../../core';

export const SessionRunPrOutcome = {
  Merged: 'merged',
  Closed: 'closed',
} as const;

export type SessionRunPrOutcome = (typeof SessionRunPrOutcome)[keyof typeof SessionRunPrOutcome];

export const sessionRunPrOutcome = core.cast.identity<SessionRunPrOutcome>();
