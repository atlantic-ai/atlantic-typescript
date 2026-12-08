import * as core from '../../../../core';

export const ListWikiEntriesRequestSource = {
  Github: 'github',
  Linear: 'linear',
  FactoryRun: 'factory_run',
  Member: 'member',
} as const;

export type ListWikiEntriesRequestSource =
  (typeof ListWikiEntriesRequestSource)[keyof typeof ListWikiEntriesRequestSource];

export const listWikiEntriesRequestSource = core.cast.identity<ListWikiEntriesRequestSource>();
