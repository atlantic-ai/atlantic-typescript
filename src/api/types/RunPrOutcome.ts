import * as core from '../../core';

export const RunPrOutcome = {
  Merged: 'merged',
  Closed: 'closed',
} as const;

export type RunPrOutcome = (typeof RunPrOutcome)[keyof typeof RunPrOutcome];

export const runPrOutcome = core.cast.identity<RunPrOutcome>();
