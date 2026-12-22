import {
  UpdateFactoryWorkAccessDto,
  updateFactoryWorkAccessDto,
} from '../../../../types/UpdateFactoryWorkAccessDto';

export interface ChangeWhoSeesRunRequest {
  /** The run id. */
  id: string;
  body: UpdateFactoryWorkAccessDto;
}
