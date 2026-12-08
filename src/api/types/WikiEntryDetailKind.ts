import * as core from '../../core';

export const WikiEntryDetailKind = {
  ContextFact: 'context_fact',
  Lesson: 'lesson',
} as const;

export type WikiEntryDetailKind = (typeof WikiEntryDetailKind)[keyof typeof WikiEntryDetailKind];

export const wikiEntryDetailKind = core.cast.identity<WikiEntryDetailKind>();
