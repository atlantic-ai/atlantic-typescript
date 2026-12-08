import * as core from '../../core';

export const RunQaScenarioStatus = {
  Pending: 'pending',
  Running: 'running',
  Pass: 'pass',
  Fail: 'fail',
  Error: 'error',
  Skipped: 'skipped',
} as const;

export type RunQaScenarioStatus = (typeof RunQaScenarioStatus)[keyof typeof RunQaScenarioStatus];

export const runQaScenarioStatus = core.cast.identity<RunQaScenarioStatus>();
