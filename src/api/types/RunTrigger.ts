import * as core from '../../core';

export interface RunTrigger {
  /** Where the work came from: `api` for a task given to `POST /runs`, or the connected source that reported it (`linear`, `github`, `hubspot`, `session`, …). */
  source: string;
  /** The source's own reference for the record: for `api`, the task's `ref`. */
  ref: string;
  title: string;
  /** The record at its source. */
  url?: string;
  /** What the run was asked to do, as the record says it. */
  detail?: string;
}

/**
 * Cast schema for the RunTrigger model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const runTrigger = core.cast.identity<RunTrigger>();

/**
 * Cast schema for mapping API responses to the RunTrigger application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const runTriggerResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['source', 'ref', 'title', 'url', 'detail']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      source: raw['source'],
      ref: raw['ref'],
      title: raw['title'],
      url: raw['url'],
      detail: raw['detail'],
    };
  },
  ['source', 'ref', 'title'],
);

/**
 * Cast schema for mapping the RunTrigger application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const runTriggerRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      source: raw['source'],
      ref: raw['ref'],
      title: raw['title'],
      url: raw['url'],
      detail: raw['detail'],
    };
  },
  ['source', 'ref', 'title'],
);
