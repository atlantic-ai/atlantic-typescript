import * as core from '../../core';
import { RunRecordingKind, runRecordingKind } from './RunRecordingKind';
import { RunRecordingSurface, runRecordingSurface } from './RunRecordingSurface';
import { RunRecordingPlatform, runRecordingPlatform } from './RunRecordingPlatform';

export interface RunRecording {
  kind: RunRecordingKind;
  /** The recording's id within the run. */
  id?: string;
  surface?: RunRecordingSurface;
  platform?: RunRecordingPlatform;
  repository?: string;
  /** For a recording in several parts: this part, from 1. */
  partIndex?: number;
  partCount?: number;
  /** Where to download or play the video. */
  url: string;
}

export namespace RunRecording {
  export type Kind = RunRecordingKind;
  export const Kind = RunRecordingKind;
  export type Surface = RunRecordingSurface;
  export const Surface = RunRecordingSurface;
  export type Platform = RunRecordingPlatform;
  export const Platform = RunRecordingPlatform;
}

/**
 * Cast schema for the RunRecording model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const runRecording = core.cast.identity<RunRecording>();

/**
 * Cast schema for mapping API responses to the RunRecording application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const runRecordingResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'kind',
      'id',
      'surface',
      'platform',
      'repository',
      'partIndex',
      'partCount',
      'url',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      kind: raw['kind'],
      id: raw['id'],
      surface: raw['surface'],
      platform: raw['platform'],
      repository: raw['repository'],
      partIndex: raw['partIndex'],
      partCount: raw['partCount'],
      url: raw['url'],
    };
  },
  ['kind', 'url'],
);

/**
 * Cast schema for mapping the RunRecording application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const runRecordingRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      kind: raw['kind'],
      id: raw['id'],
      surface: raw['surface'],
      platform: raw['platform'],
      repository: raw['repository'],
      partIndex: raw['partIndex'],
      partCount: raw['partCount'],
      url: raw['url'],
    };
  },
  ['kind', 'url'],
);
