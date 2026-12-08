import * as core from '../../core';

export const WikiReceiptEvidenceRelation = {
  Support: 'support',
  Contradiction: 'contradiction',
} as const;

export type WikiReceiptEvidenceRelation =
  (typeof WikiReceiptEvidenceRelation)[keyof typeof WikiReceiptEvidenceRelation];

export const wikiReceiptEvidenceRelation = core.cast.identity<WikiReceiptEvidenceRelation>();
