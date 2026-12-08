import * as core from '../../core';

export const WikiEntryDetailSource = {
  Github: 'github',
  Linear: 'linear',
  FactoryRun: 'factory_run',
  Member: 'member',
} as const;

export type WikiEntryDetailSource =
  (typeof WikiEntryDetailSource)[keyof typeof WikiEntryDetailSource];

export const wikiEntryDetailSource = core.cast.identity<WikiEntryDetailSource>();
