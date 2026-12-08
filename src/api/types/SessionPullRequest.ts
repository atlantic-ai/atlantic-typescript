import * as core from '../../core';

export interface SessionPullRequest {
  repository: string;
  number: number;
  url: string | null;
  branch: string | null;
}

/**
 * Cast schema for the SessionPullRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionPullRequest = core.cast.identity<SessionPullRequest>();

/**
 * Cast schema for mapping API responses to the SessionPullRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionPullRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['repository', 'number', 'url', 'branch']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      repository: raw['repository'],
      number: raw['number'],
      url: raw['url'],
      branch: raw['branch'],
    };
  },
  ['repository', 'number', 'url', 'branch'],
);

/**
 * Cast schema for mapping the SessionPullRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionPullRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      repository: raw['repository'],
      number: raw['number'],
      url: raw['url'],
      branch: raw['branch'],
    };
  },
  ['repository', 'number', 'url', 'branch'],
);
