import * as core from '../../core';

export const UpdateFactoryWorkAccessDtoVisibility = {
  Private: 'private',
  Groups: 'groups',
  Org: 'org',
} as const;

export type UpdateFactoryWorkAccessDtoVisibility =
  (typeof UpdateFactoryWorkAccessDtoVisibility)[keyof typeof UpdateFactoryWorkAccessDtoVisibility];

export const updateFactoryWorkAccessDtoVisibility =
  core.cast.identity<UpdateFactoryWorkAccessDtoVisibility>();
