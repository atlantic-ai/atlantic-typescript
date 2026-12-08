import * as core from '../../core';

export const SkillVersionStatus = {
  Draft: 'draft',
  ApplicationSubmitted: 'application_submitted',
  UnderReview: 'under_review',
  Published: 'published',
  ChangesRequested: 'changes_requested',
  Rejected: 'rejected',
  Suspended: 'suspended',
} as const;

export type SkillVersionStatus = (typeof SkillVersionStatus)[keyof typeof SkillVersionStatus];

export const skillVersionStatus = core.cast.identity<SkillVersionStatus>();
