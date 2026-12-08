import * as core from '../../../../core';

export const ListWikiEntriesRequestKind = {
  ContextFact: 'context_fact',
  Lesson: 'lesson',
} as const;

export type ListWikiEntriesRequestKind =
  (typeof ListWikiEntriesRequestKind)[keyof typeof ListWikiEntriesRequestKind];

export const listWikiEntriesRequestKind = core.cast.identity<ListWikiEntriesRequestKind>();
