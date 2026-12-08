import * as core from '../../core';
import { WikiEntryReceiptSource, wikiEntryReceiptSource } from './WikiEntryReceiptSource';
import {
  WikiReceiptEvidence,
  wikiReceiptEvidence,
  wikiReceiptEvidenceRequest,
  wikiReceiptEvidenceResponse,
} from './WikiReceiptEvidence';

export interface WikiEntryReceipt {
  id: string;
  source: WikiEntryReceiptSource;
  /** What happened at the source. */
  eventType: string;
  occurredAt: string;
  repository: string | null;
  /** Where to see it at the source. */
  url: string | null;
  summary: string | null;
  /** Whether it supports or contradicts the entry, and how much. */
  evidence: WikiReceiptEvidence[];
}

export namespace WikiEntryReceipt {
  export type Source = WikiEntryReceiptSource;
  export const Source = WikiEntryReceiptSource;
}

/**
 * Cast schema for the WikiEntryReceipt model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const wikiEntryReceipt = core.cast.identity<WikiEntryReceipt>();

/**
 * Cast schema for mapping API responses to the WikiEntryReceipt application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const wikiEntryReceiptResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'source',
      'eventType',
      'occurredAt',
      'repository',
      'url',
      'summary',
      'evidence',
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
      source: raw['source'],
      eventType: raw['eventType'],
      occurredAt: raw['occurredAt'],
      repository: raw['repository'],
      url: raw['url'],
      summary: raw['summary'],
      evidence: Array.isArray(raw['evidence'])
        ? (raw['evidence'] as any[]).map((v: any) =>
            v == null ? v : wikiReceiptEvidenceResponse.parse(v),
          )
        : (raw['evidence'] as any),
    };
  },
  ['id', 'source', 'eventType', 'occurredAt', 'repository', 'url', 'summary', 'evidence'],
);

/**
 * Cast schema for mapping the WikiEntryReceipt application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const wikiEntryReceiptRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      source: raw['source'],
      eventType: raw['eventType'],
      occurredAt: raw['occurredAt'],
      repository: raw['repository'],
      url: raw['url'],
      summary: raw['summary'],
      evidence: Array.isArray(raw['evidence'])
        ? (raw['evidence'] as any[]).map((v: any) =>
            v == null ? v : wikiReceiptEvidenceRequest.parse(v),
          )
        : (raw['evidence'] as any),
    };
  },
  ['id', 'source', 'eventType', 'occurredAt', 'repository', 'url', 'summary', 'evidence'],
);
