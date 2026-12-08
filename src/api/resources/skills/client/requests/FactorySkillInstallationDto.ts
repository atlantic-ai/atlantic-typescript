export interface FactorySkillInstallationDto {
  /** The skill id. */
  id: string;
  /** The organization the skill belongs to or is installed in. */
  organizationId: string;
  /** `true` to enable the skill, `false` to pause it. */
  enabled: boolean;
}
