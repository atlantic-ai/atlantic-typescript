import * as core from '../../core';

export const SkillVisibility = {
  Private: 'private',
  Marketplace: 'marketplace',
} as const;

export type SkillVisibility = (typeof SkillVisibility)[keyof typeof SkillVisibility];

export const skillVisibility = core.cast.identity<SkillVisibility>();
