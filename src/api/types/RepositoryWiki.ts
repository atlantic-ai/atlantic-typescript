import * as core from '../../core';
import { RepositoryWikiStatus, repositoryWikiStatus } from './RepositoryWikiStatus';
import {
  RepositoryWikiJob,
  repositoryWikiJob,
  repositoryWikiJobRequest,
  repositoryWikiJobResponse,
} from './RepositoryWikiJob';
import {
  RepositoryWikiVersion,
  repositoryWikiVersion,
  repositoryWikiVersionRequest,
  repositoryWikiVersionResponse,
} from './RepositoryWikiVersion';
import {
  RepositoryWikiPage,
  repositoryWikiPage,
  repositoryWikiPageRequest,
  repositoryWikiPageResponse,
} from './RepositoryWikiPage';

export interface RepositoryWiki {
  id: string;
  repository: string;
  branch: string;
  /** `idle`: never generated. `queued` and `generating`: a generation is under way. `ready`: published. `failed`: the last generation failed (`lastError` says why); pages published before stay readable. */
  status: RepositoryWikiStatus;
  indexedCommitSha: string | null;
  generatedAt: string | null;
  lastError: string | null;
  job: RepositoryWikiJob | null;
  version?: RepositoryWikiVersion;
  /** The published pages, in reading order; empty until published. */
  pages: RepositoryWikiPage[];
}

export namespace RepositoryWiki {
  export type Status = RepositoryWikiStatus;
  export const Status = RepositoryWikiStatus;
}

/**
 * Cast schema for the RepositoryWiki model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const repositoryWiki = core.cast.identity<RepositoryWiki>();

/**
 * Cast schema for mapping API responses to the RepositoryWiki application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const repositoryWikiResponse = core.cast.object(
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
      'job',
      'version',
      'pages',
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
      job: raw['job'] == null ? raw['job'] : repositoryWikiJobResponse.parse(raw['job']),
      version:
        raw['version'] == null
          ? raw['version']
          : repositoryWikiVersionResponse.parse(raw['version']),
      pages: Array.isArray(raw['pages'])
        ? (raw['pages'] as any[]).map((v: any) =>
            v == null ? v : repositoryWikiPageResponse.parse(v),
          )
        : (raw['pages'] as any),
    };
  },
  [
    'id',
    'repository',
    'branch',
    'status',
    'indexedCommitSha',
    'generatedAt',
    'lastError',
    'job',
    'pages',
  ],
);

/**
 * Cast schema for mapping the RepositoryWiki application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const repositoryWikiRequest = core.cast.object(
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
      job: raw['job'] == null ? raw['job'] : repositoryWikiJobRequest.parse(raw['job']),
      version:
        raw['version'] == null
          ? raw['version']
          : repositoryWikiVersionRequest.parse(raw['version']),
      pages: Array.isArray(raw['pages'])
        ? (raw['pages'] as any[]).map((v: any) =>
            v == null ? v : repositoryWikiPageRequest.parse(v),
          )
        : (raw['pages'] as any),
    };
  },
  [
    'id',
    'repository',
    'branch',
    'status',
    'indexedCommitSha',
    'generatedAt',
    'lastError',
    'job',
    'pages',
  ],
);
