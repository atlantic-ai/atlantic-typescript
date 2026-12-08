import * as core from '../../core';
import { WikiEntry, wikiEntry, wikiEntryRequest, wikiEntryResponse } from './WikiEntry';

export interface WikiEntryList {
  entries: WikiEntry[];
  page: number;
  limit: number;
  /** Entries matching the filters, on all pages. */
  total: number;
  totalPages: number;
}

/**
 * Cast schema for the WikiEntryList model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const wikiEntryList = core.cast.identity<WikiEntryList>();

/**
 * Cast schema for mapping API responses to the WikiEntryList application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const wikiEntryListResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['entries', 'page', 'limit', 'total', 'totalPages']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      entries: Array.isArray(raw['entries'])
        ? (raw['entries'] as any[]).map((v: any) => (v == null ? v : wikiEntryResponse.parse(v)))
        : (raw['entries'] as any),
      page: raw['page'],
      limit: raw['limit'],
      total: raw['total'],
      totalPages: raw['totalPages'],
    };
  },
  ['entries', 'page', 'limit', 'total', 'totalPages'],
);

/**
 * Cast schema for mapping the WikiEntryList application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const wikiEntryListRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      entries: Array.isArray(raw['entries'])
        ? (raw['entries'] as any[]).map((v: any) => (v == null ? v : wikiEntryRequest.parse(v)))
        : (raw['entries'] as any),
      page: raw['page'],
      limit: raw['limit'],
      total: raw['total'],
      totalPages: raw['totalPages'],
    };
  },
  ['entries', 'page', 'limit', 'total', 'totalPages'],
);
