import {
  ReplaceFactoryWorkGrantsDto,
  replaceFactoryWorkGrantsDto,
} from '../../../../types/ReplaceFactoryWorkGrantsDto';

export interface ShareRunRequest {
  /** The run id. */
  id: string;
  body: ReplaceFactoryWorkGrantsDto;
}
