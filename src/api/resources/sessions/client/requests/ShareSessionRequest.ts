import {
  ReplaceFactoryWorkGrantsDto,
  replaceFactoryWorkGrantsDto,
} from '../../../../types/ReplaceFactoryWorkGrantsDto';

export interface ShareSessionRequest {
  /** The session. */
  id: string;
  body: ReplaceFactoryWorkGrantsDto;
}
