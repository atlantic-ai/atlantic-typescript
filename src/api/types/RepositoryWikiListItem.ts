import * as core from '../../core';
import {
  RepositoryProfile,
  repositoryProfile,
  repositoryProfileRequest,
  repositoryProfileResponse,
} from './RepositoryProfile';
import {
  RepositoryWikiListItemStatus,
  repositoryWikiListItemStatus,
} from './RepositoryWikiListItemStatus';
import {
  RepositoryWikiListItemJobStatus,
  repositoryWikiListItemJobStatus,
} from './RepositoryWikiListItemJobStatus';

export interface RepositoryWikiListItem {
  /** The repository wiki id, for `GET /wiki/repositories/{id}`; null until a wiki was first generated. */
  id: string | null;
  repository: string;
  owner: string;
  name: string;
  /** Whether the organization hid it from the list. */
  hidden: boolean;
  profile: RepositoryProfile | null;
  branch: string | null;
  /** `idle`: never generated. `queued` and `generating`: a generation is under way. `ready`: published. `failed`: the last generation failed (`lastError` says why); pages published before stay readable. */
  status: RepositoryWikiListItemStatus;
  /** Progress of the running generation, from 0 to 100. */
  progress: number;
  jobStatus: RepositoryWikiListItemJobStatus | null;
  /** The commit the published wiki was written from. */
  indexedCommitSha: string | null;
  generatedAt: string | null;
  lastError: string | null;
}

export namespace RepositoryWikiListItem {
  export type Status = RepositoryWikiListItemStatus;
  export const Status = RepositoryWikiListItemStatus;
  export type JobStatus = RepositoryWikiListItemJobStatus;
  export const JobStatus = RepositoryWikiListItemJobStatus;
}

/**
 * Cast schema for the RepositoryWikiListItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const repositoryWikiListItem = core.cast.identity<RepositoryWikiListItem>();

/**
 * Cast schema for mapping API responses to the RepositoryWikiListItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const repositoryWikiListItemResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'repository',
      'owner',
      'name',
      'hidden',
      'profile',
      'branch',
      'status',
      'progress',
      'jobStatus',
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
      owner: raw['owner'],
      name: raw['name'],
      hidden: raw['hidden'],
      profile:
        raw['profile'] == null ? raw['profile'] : repositoryProfileResponse.parse(raw['profile']),
      branch: raw['branch'],
      status: raw['status'],
      progress: raw['progress'],
      jobStatus: raw['jobStatus'],
      indexedCommitSha: raw['indexedCommitSha'],
      generatedAt: raw['generatedAt'],
      lastError: raw['lastError'],
    };
  },
  [
    'id',
    'repository',
    'owner',
    'name',
    'hidden',
    'profile',
    'branch',
    'status',
    'progress',
    'jobStatus',
    'indexedCommitSha',
    'generatedAt',
    'lastError',
  ],
);

/**
 * Cast schema for mapping the RepositoryWikiListItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const repositoryWikiListItemRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      repository: raw['repository'],
      owner: raw['owner'],
      name: raw['name'],
      hidden: raw['hidden'],
      profile:
        raw['profile'] == null ? raw['profile'] : repositoryProfileRequest.parse(raw['profile']),
      branch: raw['branch'],
      status: raw['status'],
      progress: raw['progress'],
      jobStatus: raw['jobStatus'],
      indexedCommitSha: raw['indexedCommitSha'],
      generatedAt: raw['generatedAt'],
      lastError: raw['lastError'],
    };
  },
  [
    'id',
    'repository',
    'owner',
    'name',
    'hidden',
    'profile',
    'branch',
    'status',
    'progress',
    'jobStatus',
    'indexedCommitSha',
    'generatedAt',
    'lastError',
  ],
);
