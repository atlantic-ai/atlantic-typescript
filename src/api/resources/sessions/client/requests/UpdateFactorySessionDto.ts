import {
  UpdateFactorySessionDtoCapability,
  updateFactorySessionDtoCapability,
} from '../../types/UpdateFactorySessionDtoCapability';
import {
  UpdateFactorySessionDtoAutonomy,
  updateFactorySessionDtoAutonomy,
} from '../../types/UpdateFactorySessionDtoAutonomy';

export interface UpdateFactorySessionDto {
  /** The session. */
  id: string;
  /** Repositories the session’s runs may change, each `owner/repo`. Absent or empty uses the organization’s own selection. */
  targetRepos?: string[];
  /** Capability tier for the runs the session starts, or `auto`. Absent follows the organization’s preset. */
  capability?: UpdateFactorySessionDtoCapability;
  /** `ask` (default): every change the agent proposes waits for a member’s approval. `auto`: changes are made at once. */
  autonomy?: UpdateFactorySessionDtoAutonomy;
  /** Repositories to add to the session’s own list, kept with whatever else is on it now (another member may have changed it since you read it). Not with `targetRepos`. */
  addRepos?: string[];
  /** Repositories to take off the session’s own list; taking off the last one goes back to the organization’s selection. Not with `targetRepos`. */
  removeRepos?: string[];
}

export namespace UpdateFactorySessionDto {
  export type Capability = UpdateFactorySessionDtoCapability;
  export const Capability = UpdateFactorySessionDtoCapability;
  export type Autonomy = UpdateFactorySessionDtoAutonomy;
  export const Autonomy = UpdateFactorySessionDtoAutonomy;
}
