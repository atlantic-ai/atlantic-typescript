import * as core from '../../core';

export interface RunQaEvidence {
  /** What the proof is, such as `http`, `browser`, `video`, `screenshot`, `log` or `device`. */
  kind: string;
  label: string;
  url?: string | null;
  /** For an HTTP request: the status it answered with. */
  status?: number | null;
  durationMs?: number | null;
}

/**
 * Cast schema for the RunQaEvidence model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const runQaEvidence = core.cast.identity<RunQaEvidence>();

/**
 * Cast schema for mapping API responses to the RunQaEvidence application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const runQaEvidenceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['kind', 'label', 'url', 'status', 'durationMs']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      kind: raw['kind'],
      label: raw['label'],
      url: raw['url'],
      status: raw['status'],
      durationMs: raw['durationMs'],
    };
  },
  ['kind', 'label'],
);

/**
 * Cast schema for mapping the RunQaEvidence application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const runQaEvidenceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      kind: raw['kind'],
      label: raw['label'],
      url: raw['url'],
      status: raw['status'],
      durationMs: raw['durationMs'],
    };
  },
  ['kind', 'label'],
);
