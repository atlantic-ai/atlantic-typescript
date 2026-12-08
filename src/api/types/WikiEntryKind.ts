import * as core from '../../core';

export const WikiEntryKind = {
  ContextFact: 'context_fact',
  Lesson: 'lesson',
} as const;

export type WikiEntryKind = (typeof WikiEntryKind)[keyof typeof WikiEntryKind];

export const wikiEntryKind = core.cast.identity<WikiEntryKind>();
