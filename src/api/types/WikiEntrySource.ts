import * as core from '../../core';

export const WikiEntrySource = {
  Github: 'github',
  Linear: 'linear',
  FactoryRun: 'factory_run',
  Member: 'member',
} as const;

export type WikiEntrySource = (typeof WikiEntrySource)[keyof typeof WikiEntrySource];

export const wikiEntrySource = core.cast.identity<WikiEntrySource>();
