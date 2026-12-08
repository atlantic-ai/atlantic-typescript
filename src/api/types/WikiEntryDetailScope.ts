import * as core from '../../core';

export const WikiEntryDetailScope = {
  Repository: 'repository',
  Organization: 'organization',
} as const;

export type WikiEntryDetailScope = (typeof WikiEntryDetailScope)[keyof typeof WikiEntryDetailScope];

export const wikiEntryDetailScope = core.cast.identity<WikiEntryDetailScope>();
