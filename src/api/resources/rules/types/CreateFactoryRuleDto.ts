import * as core from '../../../../core';
import {
  FactoryRuleConditionsDto,
  factoryRuleConditionsDto,
  factoryRuleConditionsDtoRequest,
  factoryRuleConditionsDtoResponse,
} from '../../../types/FactoryRuleConditionsDto';
import {
  CreateFactoryRuleDtoCapability,
  createFactoryRuleDtoCapability,
} from './CreateFactoryRuleDtoCapability';

export interface CreateFactoryRuleDto {
  /** What the rule is called. */
  name: string;
  /** The organization the rule belongs to. */
  organizationId: string;
  /** A disabled rule applies to no new run. A new rule starts enabled. */
  enabled?: boolean;
  conditions?: FactoryRuleConditionsDto;
  /** Given to every matching run as an instruction. `null` clears it. */
  instructions?: string | null;
  /** Merge matching runs' pull requests once every check passes. */
  autoMerge?: boolean;
  /** Check or status names that must also be present and passing to merge. */
  requiredChecks?: string[];
  /** The tier a matching run starts at when nobody chose one; `auto` lets the
run size the problem. `null` clears it. */
  capability?: CreateFactoryRuleDtoCapability | null;
}

export namespace CreateFactoryRuleDto {
  export type Capability = CreateFactoryRuleDtoCapability;
  export const Capability = CreateFactoryRuleDtoCapability;
}

/**
 * Cast schema for the CreateFactoryRuleDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createFactoryRuleDto = core.cast.identity<CreateFactoryRuleDto>();

/**
 * Cast schema for mapping API responses to the CreateFactoryRuleDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createFactoryRuleDtoResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'name',
      'organizationId',
      'enabled',
      'conditions',
      'instructions',
      'autoMerge',
      'requiredChecks',
      'capability',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      name: raw['name'],
      organizationId: raw['organizationId'],
      enabled: raw['enabled'],
      conditions:
        raw['conditions'] == null
          ? raw['conditions']
          : factoryRuleConditionsDtoResponse.parse(raw['conditions']),
      instructions: raw['instructions'],
      autoMerge: raw['autoMerge'],
      requiredChecks: raw['requiredChecks'],
      capability: raw['capability'],
    };
  },
  ['name', 'organizationId'],
);

/**
 * Cast schema for mapping the CreateFactoryRuleDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createFactoryRuleDtoRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      name: raw['name'],
      organizationId: raw['organizationId'],
      enabled: raw['enabled'],
      conditions:
        raw['conditions'] == null
          ? raw['conditions']
          : factoryRuleConditionsDtoRequest.parse(raw['conditions']),
      instructions: raw['instructions'],
      autoMerge: raw['autoMerge'],
      requiredChecks: raw['requiredChecks'],
      capability: raw['capability'],
    };
  },
  ['name', 'organizationId'],
);
