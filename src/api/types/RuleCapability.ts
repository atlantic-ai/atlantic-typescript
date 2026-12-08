import * as core from '../../core';

export const RuleCapability = {
  Auto: 'auto',
  Low: 'low',
  Medium: 'medium',
  High: 'high',
  Max: 'max',
} as const;

export type RuleCapability = (typeof RuleCapability)[keyof typeof RuleCapability];

export const ruleCapability = core.cast.identity<RuleCapability>();
