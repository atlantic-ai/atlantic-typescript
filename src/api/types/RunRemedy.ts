import * as core from '../../core';
import { RunRemedyOwner, runRemedyOwner } from './RunRemedyOwner';

export interface RunRemedy {
  /** What went wrong, as a stable code. */
  kind: string;
  /** `you`: something in your organization or repository has to change. `factory`: the problem is on our side. */
  owner: RunRemedyOwner;
  title: string;
  /** What happened, in one sentence. */
  detail: string;
  repo: string | null;
  /** Environment variable names the run found missing. */
  keys: string[];
  /** What to do, in order. */
  steps: string[];
  /** True when supplying what is missing continues this run instead of starting a new one. */
  resumable: boolean;
}

export namespace RunRemedy {
  export type Owner = RunRemedyOwner;
  export const Owner = RunRemedyOwner;
}

/**
 * Cast schema for the RunRemedy model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const runRemedy = core.cast.identity<RunRemedy>();

/**
 * Cast schema for mapping API responses to the RunRemedy application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const runRemedyResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'kind',
      'owner',
      'title',
      'detail',
      'repo',
      'keys',
      'steps',
      'resumable',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      kind: raw['kind'],
      owner: raw['owner'],
      title: raw['title'],
      detail: raw['detail'],
      repo: raw['repo'],
      keys: raw['keys'],
      steps: raw['steps'],
      resumable: raw['resumable'],
    };
  },
  ['kind', 'owner', 'title', 'detail', 'repo', 'keys', 'steps', 'resumable'],
);

/**
 * Cast schema for mapping the RunRemedy application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const runRemedyRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      kind: raw['kind'],
      owner: raw['owner'],
      title: raw['title'],
      detail: raw['detail'],
      repo: raw['repo'],
      keys: raw['keys'],
      steps: raw['steps'],
      resumable: raw['resumable'],
    };
  },
  ['kind', 'owner', 'title', 'detail', 'repo', 'keys', 'steps', 'resumable'],
);
