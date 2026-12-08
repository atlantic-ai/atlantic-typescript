import * as core from '../../../../core';

export const DeleteFactoryWikiDtoConfirmation = {
  Delete: 'DELETE',
} as const;

export type DeleteFactoryWikiDtoConfirmation =
  (typeof DeleteFactoryWikiDtoConfirmation)[keyof typeof DeleteFactoryWikiDtoConfirmation];

export const deleteFactoryWikiDtoConfirmation =
  core.cast.identity<DeleteFactoryWikiDtoConfirmation>();
