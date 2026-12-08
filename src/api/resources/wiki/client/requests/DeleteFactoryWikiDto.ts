import {
  DeleteFactoryWikiDtoConfirmation,
  deleteFactoryWikiDtoConfirmation,
} from '../../types/DeleteFactoryWikiDtoConfirmation';

export interface DeleteFactoryWikiDto {
  /** The wiki entry id. */
  id: string;
  /** The organization the entry belongs to. */
  organizationId: string;
  /** Must be `DELETE`, to confirm the deletion. */
  confirmation: DeleteFactoryWikiDtoConfirmation;
}

export namespace DeleteFactoryWikiDto {
  export type Confirmation = DeleteFactoryWikiDtoConfirmation;
  export const Confirmation = DeleteFactoryWikiDtoConfirmation;
}
