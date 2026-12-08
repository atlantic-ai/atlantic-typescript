import * as core from '../../core';

export const RunRecordingPlatform = {
  Android: 'android',
  Ios: 'ios',
} as const;

export type RunRecordingPlatform = (typeof RunRecordingPlatform)[keyof typeof RunRecordingPlatform];

export const runRecordingPlatform = core.cast.identity<RunRecordingPlatform>();
