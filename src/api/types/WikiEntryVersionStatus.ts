import * as core from '../../core';

export const WikiEntryVersionStatus = {
  Active: 'active',
  Superseded: 'superseded',
  Deactivated: 'deactivated',
} as const;

export type WikiEntryVersionStatus =
  (typeof WikiEntryVersionStatus)[keyof typeof WikiEntryVersionStatus];

export const wikiEntryVersionStatus = core.cast.identity<WikiEntryVersionStatus>();
