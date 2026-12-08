import * as core from '../../core';

export interface RunTimelineEvent {
  id: string;
  runId: string;
  /** The event's position on the run's timeline, from 1. */
  seq: number;
  /** What happened, such as `run_started`, `stage`, `patch_file`, `pull_request`, `preview_ready`, `qa_verdict` or `run_finished`. New types may appear; skip the ones you do not use. */
  type: string;
  /** The event's details. Their shape depends on `type`. */
  payload: Record<string, unknown> | null;
  createdAt: string;
}

/**
 * Cast schema for the RunTimelineEvent model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const runTimelineEvent = core.cast.identity<RunTimelineEvent>();

/**
 * Cast schema for mapping API responses to the RunTimelineEvent application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const runTimelineEventResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['id', 'runId', 'seq', 'type', 'payload', 'createdAt']);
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
      seq: raw['seq'],
      type: raw['type'],
      payload: raw['payload'],
      createdAt: raw['createdAt'],
    };
  },
  ['id', 'runId', 'seq', 'type', 'payload', 'createdAt'],
);

/**
 * Cast schema for mapping the RunTimelineEvent application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const runTimelineEventRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      runId: raw['runId'],
      seq: raw['seq'],
      type: raw['type'],
      payload: raw['payload'],
      createdAt: raw['createdAt'],
    };
  },
  ['id', 'runId', 'seq', 'type', 'payload', 'createdAt'],
);
