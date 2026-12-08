import * as core from '../../core';

export const RunPullRequestOutcome = {
  Merged: 'merged',
  Closed: 'closed',
} as const;

export type RunPullRequestOutcome =
  (typeof RunPullRequestOutcome)[keyof typeof RunPullRequestOutcome];

export const runPullRequestOutcome = core.cast.identity<RunPullRequestOutcome>();
