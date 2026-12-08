import * as core from '../../core';

export const WikiEntrySourcesItem = {
  Github: 'github',
  Linear: 'linear',
  FactoryRun: 'factory_run',
  Member: 'member',
} as const;

export type WikiEntrySourcesItem = (typeof WikiEntrySourcesItem)[keyof typeof WikiEntrySourcesItem];

export const wikiEntrySourcesItem = core.cast.identity<WikiEntrySourcesItem>();
