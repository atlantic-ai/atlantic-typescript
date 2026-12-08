import * as core from '../../core';
import {
  WikiReceiptEvidenceRelation,
  wikiReceiptEvidenceRelation,
} from './WikiReceiptEvidenceRelation';

export interface WikiReceiptEvidence {
  relation: WikiReceiptEvidenceRelation;
  /** How much this evidence counts. */
  evidenceWeight: number;
}

export namespace WikiReceiptEvidence {
  export type Relation = WikiReceiptEvidenceRelation;
  export const Relation = WikiReceiptEvidenceRelation;
}

/**
 * Cast schema for the WikiReceiptEvidence model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const wikiReceiptEvidence = core.cast.identity<WikiReceiptEvidence>();

/**
 * Cast schema for mapping API responses to the WikiReceiptEvidence application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const wikiReceiptEvidenceResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['relation', 'evidenceWeight']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, relation: raw['relation'], evidenceWeight: raw['evidenceWeight'] };
  },
  ['relation', 'evidenceWeight'],
);

/**
 * Cast schema for mapping the WikiReceiptEvidence application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const wikiReceiptEvidenceRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { relation: raw['relation'], evidenceWeight: raw['evidenceWeight'] };
  },
  ['relation', 'evidenceWeight'],
);
