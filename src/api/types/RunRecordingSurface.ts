import * as core from '../../core';

export const RunRecordingSurface = {
  Browser: 'browser',
  Mobile: 'mobile',
} as const;

export type RunRecordingSurface = (typeof RunRecordingSurface)[keyof typeof RunRecordingSurface];

export const runRecordingSurface = core.cast.identity<RunRecordingSurface>();
