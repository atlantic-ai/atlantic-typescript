import * as core from '../../core';
import {
  RepositoryWikiCitation,
  repositoryWikiCitation,
  repositoryWikiCitationRequest,
  repositoryWikiCitationResponse,
} from './RepositoryWikiCitation';

export interface RepositoryWikiPage {
  id: string;
  slug: string;
  title: string;
  /** The slug of the page this one sits under; null at the top. */
  parentSlug: string | null;
  /** Position among its siblings, lowest first. */
  sortOrder: number;
  summary: string;
  /** The page, in Markdown. */
  markdown: string;
  /** The source lines the page is based on. */
  citations: RepositoryWikiCitation[];
}

/**
 * Cast schema for the RepositoryWikiPage model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const repositoryWikiPage = core.cast.identity<RepositoryWikiPage>();

/**
 * Cast schema for mapping API responses to the RepositoryWikiPage application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const repositoryWikiPageResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'slug',
      'title',
      'parentSlug',
      'sortOrder',
      'summary',
      'markdown',
      'citations',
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
      slug: raw['slug'],
      title: raw['title'],
      parentSlug: raw['parentSlug'],
      sortOrder: raw['sortOrder'],
      summary: raw['summary'],
      markdown: raw['markdown'],
      citations: Array.isArray(raw['citations'])
        ? (raw['citations'] as any[]).map((v: any) =>
            v == null ? v : repositoryWikiCitationResponse.parse(v),
          )
        : (raw['citations'] as any),
    };
  },
  ['id', 'slug', 'title', 'parentSlug', 'sortOrder', 'summary', 'markdown', 'citations'],
);

/**
 * Cast schema for mapping the RepositoryWikiPage application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const repositoryWikiPageRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      slug: raw['slug'],
      title: raw['title'],
      parentSlug: raw['parentSlug'],
      sortOrder: raw['sortOrder'],
      summary: raw['summary'],
      markdown: raw['markdown'],
      citations: Array.isArray(raw['citations'])
        ? (raw['citations'] as any[]).map((v: any) =>
            v == null ? v : repositoryWikiCitationRequest.parse(v),
          )
        : (raw['citations'] as any),
    };
  },
  ['id', 'slug', 'title', 'parentSlug', 'sortOrder', 'summary', 'markdown', 'citations'],
);
