import * as core from '../../core';

export const SessionCapability = {
  Auto: 'auto',
  Low: 'low',
  Medium: 'medium',
  High: 'high',
  Max: 'max',
} as const;

export type SessionCapability = (typeof SessionCapability)[keyof typeof SessionCapability];

export const sessionCapability = core.cast.identity<SessionCapability>();
