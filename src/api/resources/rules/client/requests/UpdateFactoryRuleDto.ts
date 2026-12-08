import {
  FactoryRuleConditionsDto,
  factoryRuleConditionsDto,
} from '../../../../types/FactoryRuleConditionsDto';
import {
  UpdateFactoryRuleDtoCapability,
  updateFactoryRuleDtoCapability,
} from '../../types/UpdateFactoryRuleDtoCapability';

export interface UpdateFactoryRuleDto {
  /** The rule id. */
  id: string;
  /** The organization the rule belongs to. */
  organizationId: string;
  /** What the rule is called. */
  name?: string;
  /** A disabled rule applies to no new run. A new rule starts enabled. */
  enabled?: boolean;
  conditions?: FactoryRuleConditionsDto;
  /** Given to every matching run as an instruction. `null` clears it. */
  instructions?: string | null;
  /** Merge matching runs' pull requests once every check passes. */
  autoMerge?: boolean;
  /** Check or status names that must also be present and passing to merge. */
  requiredChecks?: string[];
  /**
   * The tier a matching run starts at when nobody chose one; `auto` lets the
   * run size the problem. `null` clears it.
   */
  capability?: UpdateFactoryRuleDtoCapability | null;
}

export namespace UpdateFactoryRuleDto {
  export type Capability = UpdateFactoryRuleDtoCapability;
  export const Capability = UpdateFactoryRuleDtoCapability;
}
