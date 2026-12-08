import * as core from '../../../../core';

export const ListWikiEntriesRequestStatus = {
  Active: 'active',
  Superseded: 'superseded',
  Deactivated: 'deactivated',
} as const;

export type ListWikiEntriesRequestStatus =
  (typeof ListWikiEntriesRequestStatus)[keyof typeof ListWikiEntriesRequestStatus];

export const listWikiEntriesRequestStatus = core.cast.identity<ListWikiEntriesRequestStatus>();
