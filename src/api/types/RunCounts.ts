import * as core from '../../core';

export interface RunCounts {
  total: number;
  /** Runs under each outcome: a finished pull request's `merged` or `closed`, otherwise the run's status. */
  byOutcome: Record<string, number>;
}

/**
 * Cast schema for the RunCounts model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const runCounts = core.cast.identity<RunCounts>();

/**
 * Cast schema for mapping API responses to the RunCounts application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const runCountsResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['total', 'byOutcome']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, total: raw['total'], byOutcome: raw['byOutcome'] };
  },
  ['total', 'byOutcome'],
);

/**
 * Cast schema for mapping the RunCounts application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const runCountsRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { total: raw['total'], byOutcome: raw['byOutcome'] };
  },
  ['total', 'byOutcome'],
);
