import * as core from '../../core';

export interface WikiPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

/**
 * Cast schema for the WikiPagination model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const wikiPagination = core.cast.identity<WikiPagination>();

/**
 * Cast schema for mapping API responses to the WikiPagination application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const wikiPaginationResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['page', 'limit', 'total', 'totalPages']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      page: raw['page'],
      limit: raw['limit'],
      total: raw['total'],
      totalPages: raw['totalPages'],
    };
  },
  ['page', 'limit', 'total', 'totalPages'],
);

/**
 * Cast schema for mapping the WikiPagination application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const wikiPaginationRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      page: raw['page'],
      limit: raw['limit'],
      total: raw['total'],
      totalPages: raw['totalPages'],
    };
  },
  ['page', 'limit', 'total', 'totalPages'],
);
