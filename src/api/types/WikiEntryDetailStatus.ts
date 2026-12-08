import * as core from '../../core';

export const WikiEntryDetailStatus = {
  Active: 'active',
  Superseded: 'superseded',
  Deactivated: 'deactivated',
} as const;

export type WikiEntryDetailStatus =
  (typeof WikiEntryDetailStatus)[keyof typeof WikiEntryDetailStatus];

export const wikiEntryDetailStatus = core.cast.identity<WikiEntryDetailStatus>();
