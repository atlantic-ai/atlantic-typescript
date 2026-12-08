import * as core from '../../core';
import { RunPullRequestOutcome, runPullRequestOutcome } from './RunPullRequestOutcome';

export interface RunPullRequest {
  number: number;
  url: string;
  /** When the pull request was opened. */
  openedAt?: string | null;
  /** How it ended. Null while it is open. */
  outcome?: RunPullRequestOutcome | null;
  closedAt?: string | null;
}

export namespace RunPullRequest {
  export type Outcome = RunPullRequestOutcome;
  export const Outcome = RunPullRequestOutcome;
}

/**
 * Cast schema for the RunPullRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const runPullRequest = core.cast.identity<RunPullRequest>();

/**
 * Cast schema for mapping API responses to the RunPullRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const runPullRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['number', 'url', 'openedAt', 'outcome', 'closedAt']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      number: raw['number'],
      url: raw['url'],
      openedAt: raw['openedAt'],
      outcome: raw['outcome'],
      closedAt: raw['closedAt'],
    };
  },
  ['number', 'url'],
);

/**
 * Cast schema for mapping the RunPullRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const runPullRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      number: raw['number'],
      url: raw['url'],
      openedAt: raw['openedAt'],
      outcome: raw['outcome'],
      closedAt: raw['closedAt'],
    };
  },
  ['number', 'url'],
);
