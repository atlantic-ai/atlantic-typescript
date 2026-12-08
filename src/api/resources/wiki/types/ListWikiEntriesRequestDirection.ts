import * as core from '../../../../core';

export const ListWikiEntriesRequestDirection = {
  Asc: 'asc',
  Desc: 'desc',
} as const;

export type ListWikiEntriesRequestDirection =
  (typeof ListWikiEntriesRequestDirection)[keyof typeof ListWikiEntriesRequestDirection];

export const listWikiEntriesRequestDirection =
  core.cast.identity<ListWikiEntriesRequestDirection>();
