import * as core from '../../core';
import { SessionRunStatus, sessionRunStatus } from './SessionRunStatus';
import { SessionRunPrOutcome, sessionRunPrOutcome } from './SessionRunPrOutcome';
import { SessionRunQaVerdict, sessionRunQaVerdict } from './SessionRunQaVerdict';

export interface SessionRun {
  id: string;
  status: SessionRunStatus;
  /** The step the run is at. */
  stage: string | null;
  title: string | null;
  pullRequestUrl: string | null;
  pullRequestNumber: number | null;
  /** What became of the pull request: `closed` means closed without merging. Null while it is open, or when there is none. */
  prOutcome: SessionRunPrOutcome | null;
  /** Where the run’s change can be tried. */
  previewUrl: string | null;
  /** What testing the change in a browser found; null when it has not run. */
  qaVerdict: SessionRunQaVerdict | null;
  createdAt: string;
  finishedAt: string | null;
}

export namespace SessionRun {
  export type Status = SessionRunStatus;
  export const Status = SessionRunStatus;
  export type PrOutcome = SessionRunPrOutcome;
  export const PrOutcome = SessionRunPrOutcome;
  export type QaVerdict = SessionRunQaVerdict;
  export const QaVerdict = SessionRunQaVerdict;
}

/**
 * Cast schema for the SessionRun model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionRun = core.cast.identity<SessionRun>();

/**
 * Cast schema for mapping API responses to the SessionRun application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionRunResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'status',
      'stage',
      'title',
      'pullRequestUrl',
      'pullRequestNumber',
      'prOutcome',
      'previewUrl',
      'qaVerdict',
      'createdAt',
      'finishedAt',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      id: raw['id'],
      status: raw['status'],
      stage: raw['stage'],
      title: raw['title'],
      pullRequestUrl: raw['pullRequestUrl'],
      pullRequestNumber: raw['pullRequestNumber'],
      prOutcome: raw['prOutcome'],
      previewUrl: raw['previewUrl'],
      qaVerdict: raw['qaVerdict'],
      createdAt: raw['createdAt'],
      finishedAt: raw['finishedAt'],
    };
  },
  [
    'id',
    'status',
    'stage',
    'title',
    'pullRequestUrl',
    'pullRequestNumber',
    'prOutcome',
    'previewUrl',
    'qaVerdict',
    'createdAt',
    'finishedAt',
  ],
);

/**
 * Cast schema for mapping the SessionRun application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionRunRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      status: raw['status'],
      stage: raw['stage'],
      title: raw['title'],
      pullRequestUrl: raw['pullRequestUrl'],
      pullRequestNumber: raw['pullRequestNumber'],
      prOutcome: raw['prOutcome'],
      previewUrl: raw['previewUrl'],
      qaVerdict: raw['qaVerdict'],
      createdAt: raw['createdAt'],
      finishedAt: raw['finishedAt'],
    };
  },
  [
    'id',
    'status',
    'stage',
    'title',
    'pullRequestUrl',
    'pullRequestNumber',
    'prOutcome',
    'previewUrl',
    'qaVerdict',
    'createdAt',
    'finishedAt',
  ],
);
