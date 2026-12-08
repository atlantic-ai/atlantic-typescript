import * as core from '../../core';
import { RunDiffHunk, runDiffHunk, runDiffHunkRequest, runDiffHunkResponse } from './RunDiffHunk';

export interface RunFileDiff {
  /** The repository and the file, as `owner/repo:path`. */
  path: string;
  hunks: RunDiffHunk[];
  /** True when the diff was cut short (very large files) or is not available (binary files). */
  hunksTruncated?: boolean;
}

/**
 * Cast schema for the RunFileDiff model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const runFileDiff = core.cast.identity<RunFileDiff>();

/**
 * Cast schema for mapping API responses to the RunFileDiff application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const runFileDiffResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['path', 'hunks', 'hunksTruncated']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      path: raw['path'],
      hunks: Array.isArray(raw['hunks'])
        ? (raw['hunks'] as any[]).map((v: any) => (v == null ? v : runDiffHunkResponse.parse(v)))
        : (raw['hunks'] as any),
      hunksTruncated: raw['hunksTruncated'],
    };
  },
  ['path', 'hunks'],
);

/**
 * Cast schema for mapping the RunFileDiff application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const runFileDiffRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      path: raw['path'],
      hunks: Array.isArray(raw['hunks'])
        ? (raw['hunks'] as any[]).map((v: any) => (v == null ? v : runDiffHunkRequest.parse(v)))
        : (raw['hunks'] as any),
      hunksTruncated: raw['hunksTruncated'],
    };
  },
  ['path', 'hunks'],
);
