import * as core from '../../../../core';

export const ListWikiEntriesRequestSort = {
  RecentlyApplied: 'recently_applied',
  RecentlyUpdated: 'recently_updated',
  Confidence: 'confidence',
  ReceiptCount: 'receipt_count',
  ApplicationCount: 'application_count',
} as const;

export type ListWikiEntriesRequestSort =
  (typeof ListWikiEntriesRequestSort)[keyof typeof ListWikiEntriesRequestSort];

export const listWikiEntriesRequestSort = core.cast.identity<ListWikiEntriesRequestSort>();
