import {
  DecideFactorySessionApprovalDtoDecision,
  decideFactorySessionApprovalDtoDecision,
} from '../../types/DecideFactorySessionApprovalDtoDecision';

export interface DecideFactorySessionApprovalDto {
  /** The session. */
  id: string;
  /** The `approval` entry, from the session’s `events`. */
  eventId: string;
  /** `approve` makes the change; `decline` leaves it undone. */
  decision: DecideFactorySessionApprovalDtoDecision;
}

export namespace DecideFactorySessionApprovalDto {
  export type Decision = DecideFactorySessionApprovalDtoDecision;
  export const Decision = DecideFactorySessionApprovalDtoDecision;
}
