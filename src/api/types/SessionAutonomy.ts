import * as core from '../../core';

export const SessionAutonomy = {
  Ask: 'ask',
  Auto: 'auto',
} as const;

export type SessionAutonomy = (typeof SessionAutonomy)[keyof typeof SessionAutonomy];

export const sessionAutonomy = core.cast.identity<SessionAutonomy>();
