import * as core from '../../core';
import {
  RunRecording,
  runRecording,
  runRecordingRequest,
  runRecordingResponse,
} from './RunRecording';

export interface RunRecordings {
  artifacts: RunRecording[];
}

/**
 * Cast schema for the RunRecordings model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const runRecordings = core.cast.identity<RunRecordings>();

/**
 * Cast schema for mapping API responses to the RunRecordings application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const runRecordingsResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['artifacts']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      artifacts: Array.isArray(raw['artifacts'])
        ? (raw['artifacts'] as any[]).map((v: any) =>
            v == null ? v : runRecordingResponse.parse(v),
          )
        : (raw['artifacts'] as any),
    };
  },
  ['artifacts'],
);

/**
 * Cast schema for mapping the RunRecordings application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const runRecordingsRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      artifacts: Array.isArray(raw['artifacts'])
        ? (raw['artifacts'] as any[]).map((v: any) =>
            v == null ? v : runRecordingRequest.parse(v),
          )
        : (raw['artifacts'] as any),
    };
  },
  ['artifacts'],
);
