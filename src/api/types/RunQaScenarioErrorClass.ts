import * as core from '../../core';

export const RunQaScenarioErrorClass = {
  Product: 'product',
  Infrastructure: 'infrastructure',
  Configuration: 'configuration',
} as const;

export type RunQaScenarioErrorClass =
  (typeof RunQaScenarioErrorClass)[keyof typeof RunQaScenarioErrorClass];

export const runQaScenarioErrorClass = core.cast.identity<RunQaScenarioErrorClass>();
