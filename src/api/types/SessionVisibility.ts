import * as core from '../../core';

export const SessionVisibility = {
  Private: 'private',
  Groups: 'groups',
  Org: 'org',
} as const;

export type SessionVisibility = (typeof SessionVisibility)[keyof typeof SessionVisibility];

export const sessionVisibility = core.cast.identity<SessionVisibility>();
