import * as core from '../../core';

export interface RepositoryWikiCitation {
  path: string;
  startLine: number;
  endLine: number;
  commitSha: string;
}

/**
 * Cast schema for the RepositoryWikiCitation model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const repositoryWikiCitation = core.cast.identity<RepositoryWikiCitation>();

/**
 * Cast schema for mapping API responses to the RepositoryWikiCitation application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const repositoryWikiCitationResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['path', 'startLine', 'endLine', 'commitSha']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      path: raw['path'],
      startLine: raw['startLine'],
      endLine: raw['endLine'],
      commitSha: raw['commitSha'],
    };
  },
  ['path', 'startLine', 'endLine', 'commitSha'],
);

/**
 * Cast schema for mapping the RepositoryWikiCitation application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const repositoryWikiCitationRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      path: raw['path'],
      startLine: raw['startLine'],
      endLine: raw['endLine'],
      commitSha: raw['commitSha'],
    };
  },
  ['path', 'startLine', 'endLine', 'commitSha'],
);
