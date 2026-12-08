import * as core from '../../core';

export const RunQaScenarioSuite = {
  Backend: 'backend',
  RepositoryAcceptance: 'repository_acceptance',
  BrowserDesktop: 'browser_desktop',
  BrowserMobile: 'browser_mobile',
  AiRoundtrip: 'ai_roundtrip',
  AndroidNative: 'android_native',
  IosNative: 'ios_native',
} as const;

export type RunQaScenarioSuite = (typeof RunQaScenarioSuite)[keyof typeof RunQaScenarioSuite];

export const runQaScenarioSuite = core.cast.identity<RunQaScenarioSuite>();
