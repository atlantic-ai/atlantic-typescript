import * as core from '../../core';

export const WikiEntryReceiptSource = {
  Github: 'github',
  Linear: 'linear',
  FactoryRun: 'factory_run',
  Member: 'member',
} as const;

export type WikiEntryReceiptSource =
  (typeof WikiEntryReceiptSource)[keyof typeof WikiEntryReceiptSource];

export const wikiEntryReceiptSource = core.cast.identity<WikiEntryReceiptSource>();
