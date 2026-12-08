import * as core from '../../core';

export const SkillMetadataRequirementsItem = {
  Repository: 'repository',
  Shell: 'shell',
  Integration: 'integration',
  SourceMaterial: 'source_material',
} as const;

export type SkillMetadataRequirementsItem =
  (typeof SkillMetadataRequirementsItem)[keyof typeof SkillMetadataRequirementsItem];

export const skillMetadataRequirementsItem = core.cast.identity<SkillMetadataRequirementsItem>();
