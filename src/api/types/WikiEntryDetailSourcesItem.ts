import * as core from '../../core';

export const WikiEntryDetailSourcesItem = {
  Github: 'github',
  Linear: 'linear',
  FactoryRun: 'factory_run',
  Member: 'member',
} as const;

export type WikiEntryDetailSourcesItem =
  (typeof WikiEntryDetailSourcesItem)[keyof typeof WikiEntryDetailSourcesItem];

export const wikiEntryDetailSourcesItem = core.cast.identity<WikiEntryDetailSourcesItem>();
