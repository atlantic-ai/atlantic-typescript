import * as core from '../../core';
import { WikiEntryKind, wikiEntryKind } from './WikiEntryKind';
import { WikiEntryStatus, wikiEntryStatus } from './WikiEntryStatus';
import { WikiEntryScope, wikiEntryScope } from './WikiEntryScope';
import { WikiEntrySource, wikiEntrySource } from './WikiEntrySource';
import { WikiEntrySourcesItem, wikiEntrySourcesItem } from './WikiEntrySourcesItem';
import { WikiEntrySources } from './WikiEntrySources';

export interface WikiEntry {
  id: string;
  /** `context_fact`: a fact about how the repository or organization works. `lesson`: something learned from how earlier work went. */
  kind: WikiEntryKind;
  /** Only `active` entries are used in new work. A `superseded` entry was replaced by a newer version (a correction or a promotion); a `deactivated` one was turned off. */
  status: WikiEntryStatus;
  /** `repository`: used for work in `repository` only. `organization`: used for work in every repository. */
  scope: WikiEntryScope;
  /** The repository, as `owner/repo`; null for organization scope. */
  repository: string | null;
  /** The entry itself, as the agent reads it. */
  canonicalText: string;
  /** Why the entry holds. */
  rationale: string;
  /** Where the entry first came from. `factory_run`: Atlantic’s own work. `member`: written by a person in the organization. */
  source: WikiEntrySource;
  /** Every kind of source that supports the entry. */
  sources: WikiEntrySourcesItem[];
  confidence: number;
  /** How many pieces of evidence support the entry. */
  receiptCount: number;
  /** How many times work has used the entry. */
  applicationCount: number;
  lastAppliedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export namespace WikiEntry {
  export type Kind = WikiEntryKind;
  export const Kind = WikiEntryKind;
  export type Status = WikiEntryStatus;
  export const Status = WikiEntryStatus;
  export type Scope = WikiEntryScope;
  export const Scope = WikiEntryScope;
  export type Source = WikiEntrySource;
  export const Source = WikiEntrySource;
  export type Sources = WikiEntrySources;
  export namespace Sources {
    export type Item = WikiEntrySourcesItem;
    export const Item = WikiEntrySourcesItem;
  }
}

/**
 * Cast schema for the WikiEntry model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const wikiEntry = core.cast.identity<WikiEntry>();

/**
 * Cast schema for mapping API responses to the WikiEntry application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const wikiEntryResponse = core.cast.object(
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
  ],
);

/**
 * Cast schema for mapping the WikiEntry application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const wikiEntryRequest = core.cast.object(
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
  ],
);
