import * as core from '../../../../core';

export const DecideFactorySessionApprovalDtoDecision = {
  Approve: 'approve',
  Decline: 'decline',
} as const;

export type DecideFactorySessionApprovalDtoDecision =
  (typeof DecideFactorySessionApprovalDtoDecision)[keyof typeof DecideFactorySessionApprovalDtoDecision];

export const decideFactorySessionApprovalDtoDecision =
  core.cast.identity<DecideFactorySessionApprovalDtoDecision>();
