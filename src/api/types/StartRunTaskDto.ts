import * as core from '../../core';

export interface StartRunTaskDto {
  /** Your own id for the task, kept on the run as `trigger.ref`. At most 140 characters. */
  ref: string;
  /** The task in one line, at most 200 characters. */
  title: string;
  /** What the run is asked to do, at most 20,000 characters: the problem, where it shows, and what done looks like. */
  detail: string;
  /** True when nobody asked for this start by hand. The organization's automatic-runs setting then decides whether it starts, as it does for every unattended start. */
  automatic?: boolean;
}

/**
 * Cast schema for the StartRunTaskDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const startRunTaskDto = core.cast.identity<StartRunTaskDto>();

/**
 * Cast schema for mapping API responses to the StartRunTaskDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const startRunTaskDtoResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['ref', 'title', 'detail', 'automatic']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      ref: raw['ref'],
      title: raw['title'],
      detail: raw['detail'],
      automatic: raw['automatic'],
    };
  },
  ['ref', 'title', 'detail'],
);

/**
 * Cast schema for mapping the StartRunTaskDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const startRunTaskDtoRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      ref: raw['ref'],
      title: raw['title'],
      detail: raw['detail'],
      automatic: raw['automatic'],
    };
  },
  ['ref', 'title', 'detail'],
);
