import {
  UpdateFactoryWorkAccessDto,
  updateFactoryWorkAccessDto,
} from '../../../../types/UpdateFactoryWorkAccessDto';

export interface ChangeWhoSeesSessionRequest {
  /** The session. */
  id: string;
  body: UpdateFactoryWorkAccessDto;
}
