import * as core from '../../core';

export const SkillSourceKind = {
  Official: 'official',
  Community: 'community',
  Reference: 'reference',
} as const;

export type SkillSourceKind = (typeof SkillSourceKind)[keyof typeof SkillSourceKind];

export const skillSourceKind = core.cast.identity<SkillSourceKind>();
