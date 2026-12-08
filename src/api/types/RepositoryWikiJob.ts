import * as core from '../../core';
import { RepositoryWikiJobStatus, repositoryWikiJobStatus } from './RepositoryWikiJobStatus';

export interface RepositoryWikiJob {
  id: string;
  status: RepositoryWikiJobStatus;
  /** From 0 to 100. */
  progress: number;
  error: string | null;
  startedAt: string | null;
  finishedAt: string | null;
}

export namespace RepositoryWikiJob {
  export type Status = RepositoryWikiJobStatus;
  export const Status = RepositoryWikiJobStatus;
}

/**
 * Cast schema for the RepositoryWikiJob model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const repositoryWikiJob = core.cast.identity<RepositoryWikiJob>();

/**
 * Cast schema for mapping API responses to the RepositoryWikiJob application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const repositoryWikiJobResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'status',
      'progress',
      'error',
      'startedAt',
      'finishedAt',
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
      status: raw['status'],
      progress: raw['progress'],
      error: raw['error'],
      startedAt: raw['startedAt'],
      finishedAt: raw['finishedAt'],
    };
  },
  ['id', 'status', 'progress', 'error', 'startedAt', 'finishedAt'],
);

/**
 * Cast schema for mapping the RepositoryWikiJob application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const repositoryWikiJobRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      status: raw['status'],
      progress: raw['progress'],
      error: raw['error'],
      startedAt: raw['startedAt'],
      finishedAt: raw['finishedAt'],
    };
  },
  ['id', 'status', 'progress', 'error', 'startedAt', 'finishedAt'],
);
