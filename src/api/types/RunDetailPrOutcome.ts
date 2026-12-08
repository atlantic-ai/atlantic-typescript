import * as core from '../../core';

export const RunDetailPrOutcome = {
  Merged: 'merged',
  Closed: 'closed',
} as const;

export type RunDetailPrOutcome = (typeof RunDetailPrOutcome)[keyof typeof RunDetailPrOutcome];

export const runDetailPrOutcome = core.cast.identity<RunDetailPrOutcome>();
