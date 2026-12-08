import * as core from '../../core';
import {
  RepositoryWikiListItem,
  repositoryWikiListItem,
  repositoryWikiListItemRequest,
  repositoryWikiListItemResponse,
} from './RepositoryWikiListItem';

export interface RepositoryWikiList {
  /** Whether a GitHub installation is connected. */
  connected: boolean;
  /** True when GitHub granted more repositories than could be listed. */
  truncated: boolean;
  /** The repositories the organization hid, as `owner/repo`. */
  hidden: string[];
  /** Every repository the organization’s GitHub access grants. */
  repositories: RepositoryWikiListItem[];
}

/**
 * Cast schema for the RepositoryWikiList model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const repositoryWikiList = core.cast.identity<RepositoryWikiList>();

/**
 * Cast schema for mapping API responses to the RepositoryWikiList application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const repositoryWikiListResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['connected', 'truncated', 'hidden', 'repositories']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      connected: raw['connected'],
      truncated: raw['truncated'],
      hidden: raw['hidden'],
      repositories: Array.isArray(raw['repositories'])
        ? (raw['repositories'] as any[]).map((v: any) =>
            v == null ? v : repositoryWikiListItemResponse.parse(v),
          )
        : (raw['repositories'] as any),
    };
  },
  ['connected', 'truncated', 'hidden', 'repositories'],
);

/**
 * Cast schema for mapping the RepositoryWikiList application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const repositoryWikiListRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      connected: raw['connected'],
      truncated: raw['truncated'],
      hidden: raw['hidden'],
      repositories: Array.isArray(raw['repositories'])
        ? (raw['repositories'] as any[]).map((v: any) =>
            v == null ? v : repositoryWikiListItemRequest.parse(v),
          )
        : (raw['repositories'] as any),
    };
  },
  ['connected', 'truncated', 'hidden', 'repositories'],
);
