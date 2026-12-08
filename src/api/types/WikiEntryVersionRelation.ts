import * as core from '../../core';

export const WikiEntryVersionRelation = {
  Origin: 'origin',
  Correction: 'correction',
  Promotion: 'promotion',
  SupersededBy: 'superseded_by',
} as const;

export type WikiEntryVersionRelation =
  (typeof WikiEntryVersionRelation)[keyof typeof WikiEntryVersionRelation];

export const wikiEntryVersionRelation = core.cast.identity<WikiEntryVersionRelation>();
