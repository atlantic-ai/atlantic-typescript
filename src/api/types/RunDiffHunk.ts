import * as core from '../../core';

export interface RunDiffHunk {
  oldStart: number;
  oldLines: number;
  newStart: number;
  newLines: number;
  /** The lines, each starting with a space, `+` or `-`. */
  lines: string[];
}

/**
 * Cast schema for the RunDiffHunk model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const runDiffHunk = core.cast.identity<RunDiffHunk>();

/**
 * Cast schema for mapping API responses to the RunDiffHunk application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const runDiffHunkResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'oldStart',
      'oldLines',
      'newStart',
      'newLines',
      'lines',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      oldStart: raw['oldStart'],
      oldLines: raw['oldLines'],
      newStart: raw['newStart'],
      newLines: raw['newLines'],
      lines: raw['lines'],
    };
  },
  ['oldStart', 'oldLines', 'newStart', 'newLines', 'lines'],
);

/**
 * Cast schema for mapping the RunDiffHunk application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const runDiffHunkRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      oldStart: raw['oldStart'],
      oldLines: raw['oldLines'],
      newStart: raw['newStart'],
      newLines: raw['newLines'],
      lines: raw['lines'],
    };
  },
  ['oldStart', 'oldLines', 'newStart', 'newLines', 'lines'],
);
