import * as core from '../../core';

export const WikiEntryScope = {
  Repository: 'repository',
  Organization: 'organization',
} as const;

export type WikiEntryScope = (typeof WikiEntryScope)[keyof typeof WikiEntryScope];

export const wikiEntryScope = core.cast.identity<WikiEntryScope>();
