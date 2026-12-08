import * as core from '../../core';

export const WikiActorType = {
  Member: 'member',
  Source: 'source',
  System: 'system',
} as const;

export type WikiActorType = (typeof WikiActorType)[keyof typeof WikiActorType];

export const wikiActorType = core.cast.identity<WikiActorType>();
