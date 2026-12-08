import { RerunRunDtoCapability, rerunRunDtoCapability } from '../../types/RerunRunDtoCapability';

export interface RerunRunDto {
  /** The run id. */
  id: string;
  /** A UUID v4 you generate for the new run. */
  streamId: string;
  /** Capability tier for the new run, or `auto`. Defaults to the organization's setting, not the tier of the run being repeated. */
  capability?: RerunRunDtoCapability;
}

export namespace RerunRunDto {
  export type Capability = RerunRunDtoCapability;
  export const Capability = RerunRunDtoCapability;
}
