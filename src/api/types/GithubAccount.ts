import * as core from '../../core';

export interface GithubAccount {
  login: string;
  /** The GitHub account type, such as `Organization` or `User`. */
  type: string;
}

/**
 * Cast schema for the GithubAccount model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const githubAccount = core.cast.identity<GithubAccount>();

/**
 * Cast schema for mapping API responses to the GithubAccount application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const githubAccountResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['login', 'type']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, login: raw['login'], type: raw['type'] };
  },
  ['login', 'type'],
);

/**
 * Cast schema for mapping the GithubAccount application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const githubAccountRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { login: raw['login'], type: raw['type'] };
  },
  ['login', 'type'],
);
