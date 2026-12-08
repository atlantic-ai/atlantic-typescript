import * as core from '../../core';

export interface WikiEntryApplication {
  id: string;
  /** The run that used the entry. */
  runId: string;
  /** The step of the run that used it. */
  stage: string;
  appliedAt: string;
  /** The entry’s text as the run was given it. */
  snapshot: string | null;
}

/**
 * Cast schema for the WikiEntryApplication model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const wikiEntryApplication = core.cast.identity<WikiEntryApplication>();

/**
 * Cast schema for mapping API responses to the WikiEntryApplication application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const wikiEntryApplicationResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['id', 'runId', 'stage', 'appliedAt', 'snapshot']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      id: raw['id'],
      runId: raw['runId'],
      stage: raw['stage'],
      appliedAt: raw['appliedAt'],
      snapshot: raw['snapshot'],
    };
  },
  ['id', 'runId', 'stage', 'appliedAt', 'snapshot'],
);

/**
 * Cast schema for mapping the WikiEntryApplication application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const wikiEntryApplicationRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      runId: raw['runId'],
      stage: raw['stage'],
      appliedAt: raw['appliedAt'],
      snapshot: raw['snapshot'],
    };
  },
  ['id', 'runId', 'stage', 'appliedAt', 'snapshot'],
);
