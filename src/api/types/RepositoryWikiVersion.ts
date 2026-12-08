import * as core from '../../core';

export interface RepositoryWikiVersion {
  id: string;
  /** The commit the pages were written from. */
  commitSha: string;
  branch: string;
  publishedAt: string | null;
}

/**
 * Cast schema for the RepositoryWikiVersion model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const repositoryWikiVersion = core.cast.identity<RepositoryWikiVersion>();

/**
 * Cast schema for mapping API responses to the RepositoryWikiVersion application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const repositoryWikiVersionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['id', 'commitSha', 'branch', 'publishedAt']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      id: raw['id'],
      commitSha: raw['commitSha'],
      branch: raw['branch'],
      publishedAt: raw['publishedAt'],
    };
  },
  ['id', 'commitSha', 'branch', 'publishedAt'],
);

/**
 * Cast schema for mapping the RepositoryWikiVersion application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const repositoryWikiVersionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      commitSha: raw['commitSha'],
      branch: raw['branch'],
      publishedAt: raw['publishedAt'],
    };
  },
  ['id', 'commitSha', 'branch', 'publishedAt'],
);
