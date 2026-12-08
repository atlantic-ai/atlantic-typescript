import * as core from '../../core';

export const RunListItemPrOutcome = {
  Merged: 'merged',
  Closed: 'closed',
} as const;

export type RunListItemPrOutcome = (typeof RunListItemPrOutcome)[keyof typeof RunListItemPrOutcome];

export const runListItemPrOutcome = core.cast.identity<RunListItemPrOutcome>();
