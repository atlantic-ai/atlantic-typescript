import * as core from '../../core';

export const UpdateFactoryWorkAccessDtoOrgAccess = {
  View: 'view',
  Edit: 'edit',
} as const;

export type UpdateFactoryWorkAccessDtoOrgAccess =
  (typeof UpdateFactoryWorkAccessDtoOrgAccess)[keyof typeof UpdateFactoryWorkAccessDtoOrgAccess];

export const updateFactoryWorkAccessDtoOrgAccess =
  core.cast.identity<UpdateFactoryWorkAccessDtoOrgAccess>();
