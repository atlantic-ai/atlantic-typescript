import * as core from '../../core';

export const RunRecordingKind = {
  Video: 'video',
} as const;

export type RunRecordingKind = (typeof RunRecordingKind)[keyof typeof RunRecordingKind];

export const runRecordingKind = core.cast.identity<RunRecordingKind>();
