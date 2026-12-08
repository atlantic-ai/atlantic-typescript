import * as core from '../../core';
import { RepositoryWikiStateStatus, repositoryWikiStateStatus } from './RepositoryWikiStateStatus';

export interface RepositoryWikiState {
  id: string;
  repository: string;
  branch: string;
  /** `idle`: never generated. `queued` and `generating`: a generation is under way. `ready`: published. `failed`: the last generation failed (`lastError` says why); pages published before stay readable. */
  status: RepositoryWikiStateStatus;
  indexedCommitSha: string | null;
  generatedAt: string | null;
  lastError: string | null;
}

export namespace RepositoryWikiState {
  export type Status = RepositoryWikiStateStatus;
  export const Status = RepositoryWikiStateStatus;
}

/**
 * Cast schema for the RepositoryWikiState model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const repositoryWikiState = core.cast.identity<RepositoryWikiState>();

/**
 * Cast schema for mapping API responses to the RepositoryWikiState application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const repositoryWikiStateResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'repository',
      'branch',
      'status',
      'indexedCommitSha',
      'generatedAt',
      'lastError',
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
      repository: raw['repository'],
      branch: raw['branch'],
      status: raw['status'],
      indexedCommitSha: raw['indexedCommitSha'],
      generatedAt: raw['generatedAt'],
      lastError: raw['lastError'],
    };
  },
  ['id', 'repository', 'branch', 'status', 'indexedCommitSha', 'generatedAt', 'lastError'],
);

/**
 * Cast schema for mapping the RepositoryWikiState application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const repositoryWikiStateRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      repository: raw['repository'],
      branch: raw['branch'],
      status: raw['status'],
      indexedCommitSha: raw['indexedCommitSha'],
      generatedAt: raw['generatedAt'],
      lastError: raw['lastError'],
    };
  },
  ['id', 'repository', 'branch', 'status', 'indexedCommitSha', 'generatedAt', 'lastError'],
);
