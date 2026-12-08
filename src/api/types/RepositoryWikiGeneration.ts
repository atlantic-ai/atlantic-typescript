import * as core from '../../core';
import {
  RepositoryWikiState,
  repositoryWikiState,
  repositoryWikiStateRequest,
  repositoryWikiStateResponse,
} from './RepositoryWikiState';
import {
  RepositoryWikiJob,
  repositoryWikiJob,
  repositoryWikiJobRequest,
  repositoryWikiJobResponse,
} from './RepositoryWikiJob';

export interface RepositoryWikiGeneration {
  repository: RepositoryWikiState;
  job: RepositoryWikiJob;
}

/**
 * Cast schema for the RepositoryWikiGeneration model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const repositoryWikiGeneration = core.cast.identity<RepositoryWikiGeneration>();

/**
 * Cast schema for mapping API responses to the RepositoryWikiGeneration application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const repositoryWikiGenerationResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['repository', 'job']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      repository:
        raw['repository'] == null
          ? raw['repository']
          : repositoryWikiStateResponse.parse(raw['repository']),
      job: raw['job'] == null ? raw['job'] : repositoryWikiJobResponse.parse(raw['job']),
    };
  },
  ['repository', 'job'],
);

/**
 * Cast schema for mapping the RepositoryWikiGeneration application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const repositoryWikiGenerationRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      repository:
        raw['repository'] == null
          ? raw['repository']
          : repositoryWikiStateRequest.parse(raw['repository']),
      job: raw['job'] == null ? raw['job'] : repositoryWikiJobRequest.parse(raw['job']),
    };
  },
  ['repository', 'job'],
);
