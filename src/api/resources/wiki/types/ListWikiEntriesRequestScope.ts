import * as core from '../../../../core';

export const ListWikiEntriesRequestScope = {
  Repository: 'repository',
  Organization: 'organization',
} as const;

export type ListWikiEntriesRequestScope =
  (typeof ListWikiEntriesRequestScope)[keyof typeof ListWikiEntriesRequestScope];

export const listWikiEntriesRequestScope = core.cast.identity<ListWikiEntriesRequestScope>();
