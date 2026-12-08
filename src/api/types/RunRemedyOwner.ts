import * as core from '../../core';

export const RunRemedyOwner = {
  You: 'you',
  Factory: 'factory',
} as const;

export type RunRemedyOwner = (typeof RunRemedyOwner)[keyof typeof RunRemedyOwner];

export const runRemedyOwner = core.cast.identity<RunRemedyOwner>();
