import * as core from '../../core';

export const WikiEntryStatus = {
  Active: 'active',
  Superseded: 'superseded',
  Deactivated: 'deactivated',
} as const;

export type WikiEntryStatus = (typeof WikiEntryStatus)[keyof typeof WikiEntryStatus];

export const wikiEntryStatus = core.cast.identity<WikiEntryStatus>();
