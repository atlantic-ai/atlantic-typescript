import * as core from '../../core';
import { WikiEntryDetailKind, wikiEntryDetailKind } from './WikiEntryDetailKind';
import { WikiEntryDetailStatus, wikiEntryDetailStatus } from './WikiEntryDetailStatus';
import { WikiEntryDetailScope, wikiEntryDetailScope } from './WikiEntryDetailScope';
import { WikiEntryDetailSource, wikiEntryDetailSource } from './WikiEntryDetailSource';
import {
  WikiEntryDetailSourcesItem,
  wikiEntryDetailSourcesItem,
} from './WikiEntryDetailSourcesItem';
import {
  WikiEntryVersion,
  wikiEntryVersion,
  wikiEntryVersionRequest,
  wikiEntryVersionResponse,
} from './WikiEntryVersion';
import {
  WikiEntryReceipt,
  wikiEntryReceipt,
  wikiEntryReceiptRequest,
  wikiEntryReceiptResponse,
} from './WikiEntryReceipt';
import {
  WikiEntryApplication,
  wikiEntryApplication,
  wikiEntryApplicationRequest,
  wikiEntryApplicationResponse,
} from './WikiEntryApplication';
import {
  WikiPagination,
  wikiPagination,
  wikiPaginationRequest,
  wikiPaginationResponse,
} from './WikiPagination';
import { WikiActor, wikiActor, wikiActorRequest, wikiActorResponse } from './WikiActor';
import { WikiEntryDetailSources } from './WikiEntryDetailSources';

export interface WikiEntryDetail {
  id: string;
  /** `context_fact`: a fact about how the repository or organization works. `lesson`: something learned from how earlier work went. */
  kind: WikiEntryDetailKind;
  /** Only `active` entries are used in new work. A `superseded` entry was replaced by a newer version (a correction or a promotion); a `deactivated` one was turned off. */
  status: WikiEntryDetailStatus;
  /** `repository`: used for work in `repository` only. `organization`: used for work in every repository. */
  scope: WikiEntryDetailScope;
  /** The repository, as `owner/repo`; null for organization scope. */
  repository: string | null;
  /** The entry itself, as the agent reads it. */
  canonicalText: string;
  /** Why the entry holds. */
  rationale: string;
  /** Where the entry first came from. `factory_run`: Atlantic’s own work. `member`: written by a person in the organization. */
  source: WikiEntryDetailSource;
  /** Every kind of source that supports the entry. */
  sources: WikiEntryDetailSourcesItem[];
  confidence: number;
  /** How many pieces of evidence support the entry. */
  receiptCount: number;
  /** How many times work has used the entry. */
  applicationCount: number;
  lastAppliedAt: string | null;
  createdAt: string;
  updatedAt: string;
  tags: string[];
  /** Repository paths the entry is about. */
  paths: string[];
  /** Other things the entry refers to, such as issue keys. */
  refs: string[];
  /** Every version of the entry, oldest first. */
  versionChain: WikiEntryVersion[];
  /** The evidence for the entry, one page of it (`receiptPage`, `receiptLimit`). */
  receipts: WikiEntryReceipt[];
  /** The runs that used the entry, one page of them (`applicationPage`, `applicationLimit`). */
  applications: WikiEntryApplication[];
  receiptPagination: WikiPagination;
  applicationPagination: WikiPagination;
  attribution: WikiActor;
}

export namespace WikiEntryDetail {
  export type Kind = WikiEntryDetailKind;
  export const Kind = WikiEntryDetailKind;
  export type Status = WikiEntryDetailStatus;
  export const Status = WikiEntryDetailStatus;
  export type Scope = WikiEntryDetailScope;
  export const Scope = WikiEntryDetailScope;
  export type Source = WikiEntryDetailSource;
  export const Source = WikiEntryDetailSource;
  export type Sources = WikiEntryDetailSources;
  export namespace Sources {
    export type Item = WikiEntryDetailSourcesItem;
    export const Item = WikiEntryDetailSourcesItem;
  }
}

/**
 * Cast schema for the WikiEntryDetail model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const wikiEntryDetail = core.cast.identity<WikiEntryDetail>();

/**
 * Cast schema for mapping API responses to the WikiEntryDetail application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const wikiEntryDetailResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'kind',
      'status',
      'scope',
      'repository',
      'canonicalText',
      'rationale',
      'source',
      'sources',
      'confidence',
      'receiptCount',
      'applicationCount',
      'lastAppliedAt',
      'createdAt',
      'updatedAt',
      'tags',
      'paths',
      'refs',
      'versionChain',
      'receipts',
      'applications',
      'receiptPagination',
      'applicationPagination',
      'attribution',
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
      kind: raw['kind'],
      status: raw['status'],
      scope: raw['scope'],
      repository: raw['repository'],
      canonicalText: raw['canonicalText'],
      rationale: raw['rationale'],
      source: raw['source'],
      sources: raw['sources'],
      confidence: raw['confidence'],
      receiptCount: raw['receiptCount'],
      applicationCount: raw['applicationCount'],
      lastAppliedAt: raw['lastAppliedAt'],
      createdAt: raw['createdAt'],
      updatedAt: raw['updatedAt'],
      tags: raw['tags'],
      paths: raw['paths'],
      refs: raw['refs'],
      versionChain: Array.isArray(raw['versionChain'])
        ? (raw['versionChain'] as any[]).map((v: any) =>
            v == null ? v : wikiEntryVersionResponse.parse(v),
          )
        : (raw['versionChain'] as any),
      receipts: Array.isArray(raw['receipts'])
        ? (raw['receipts'] as any[]).map((v: any) =>
            v == null ? v : wikiEntryReceiptResponse.parse(v),
          )
        : (raw['receipts'] as any),
      applications: Array.isArray(raw['applications'])
        ? (raw['applications'] as any[]).map((v: any) =>
            v == null ? v : wikiEntryApplicationResponse.parse(v),
          )
        : (raw['applications'] as any),
      receiptPagination:
        raw['receiptPagination'] == null
          ? raw['receiptPagination']
          : wikiPaginationResponse.parse(raw['receiptPagination']),
      applicationPagination:
        raw['applicationPagination'] == null
          ? raw['applicationPagination']
          : wikiPaginationResponse.parse(raw['applicationPagination']),
      attribution:
        raw['attribution'] == null
          ? raw['attribution']
          : wikiActorResponse.parse(raw['attribution']),
    };
  },
  [
    'id',
    'kind',
    'status',
    'scope',
    'repository',
    'canonicalText',
    'rationale',
    'source',
    'sources',
    'confidence',
    'receiptCount',
    'applicationCount',
    'lastAppliedAt',
    'createdAt',
    'updatedAt',
    'tags',
    'paths',
    'refs',
    'versionChain',
    'receipts',
    'applications',
    'receiptPagination',
    'applicationPagination',
    'attribution',
  ],
);

/**
 * Cast schema for mapping the WikiEntryDetail application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const wikiEntryDetailRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      kind: raw['kind'],
      status: raw['status'],
      scope: raw['scope'],
      repository: raw['repository'],
      canonicalText: raw['canonicalText'],
      rationale: raw['rationale'],
      source: raw['source'],
      sources: raw['sources'],
      confidence: raw['confidence'],
      receiptCount: raw['receiptCount'],
      applicationCount: raw['applicationCount'],
      lastAppliedAt: raw['lastAppliedAt'],
      createdAt: raw['createdAt'],
      updatedAt: raw['updatedAt'],
      tags: raw['tags'],
      paths: raw['paths'],
      refs: raw['refs'],
      versionChain: Array.isArray(raw['versionChain'])
        ? (raw['versionChain'] as any[]).map((v: any) =>
            v == null ? v : wikiEntryVersionRequest.parse(v),
          )
        : (raw['versionChain'] as any),
      receipts: Array.isArray(raw['receipts'])
        ? (raw['receipts'] as any[]).map((v: any) =>
            v == null ? v : wikiEntryReceiptRequest.parse(v),
          )
        : (raw['receipts'] as any),
      applications: Array.isArray(raw['applications'])
        ? (raw['applications'] as any[]).map((v: any) =>
            v == null ? v : wikiEntryApplicationRequest.parse(v),
          )
        : (raw['applications'] as any),
      receiptPagination:
        raw['receiptPagination'] == null
          ? raw['receiptPagination']
          : wikiPaginationRequest.parse(raw['receiptPagination']),
      applicationPagination:
        raw['applicationPagination'] == null
          ? raw['applicationPagination']
          : wikiPaginationRequest.parse(raw['applicationPagination']),
      attribution:
        raw['attribution'] == null
          ? raw['attribution']
          : wikiActorRequest.parse(raw['attribution']),
    };
  },
  [
    'id',
    'kind',
    'status',
    'scope',
    'repository',
    'canonicalText',
    'rationale',
    'source',
    'sources',
    'confidence',
    'receiptCount',
    'applicationCount',
    'lastAppliedAt',
    'createdAt',
    'updatedAt',
    'tags',
    'paths',
    'refs',
    'versionChain',
    'receipts',
    'applications',
    'receiptPagination',
    'applicationPagination',
    'attribution',
  ],
);
