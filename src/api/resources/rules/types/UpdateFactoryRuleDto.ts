import * as core from '../../../../core';
import {
  FactoryRuleConditionsDto,
  factoryRuleConditionsDto,
  factoryRuleConditionsDtoRequest,
  factoryRuleConditionsDtoResponse,
} from '../../../types/FactoryRuleConditionsDto';
import {
  UpdateFactoryRuleDtoCapability,
  updateFactoryRuleDtoCapability,
} from './UpdateFactoryRuleDtoCapability';
import { UpdateFactoryRuleDto } from '../client/requests/UpdateFactoryRuleDto';

export type { UpdateFactoryRuleDto };

/**
 * Cast schema for the UpdateFactoryRuleDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const updateFactoryRuleDto = core.cast.identity<UpdateFactoryRuleDto>();

/**
 * Cast schema for mapping API responses to the UpdateFactoryRuleDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const updateFactoryRuleDtoResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'organizationId',
      'name',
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
      organizationId: raw['organizationId'],
      name: raw['name'],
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
  ['organizationId'],
);

/**
 * Cast schema for mapping the UpdateFactoryRuleDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const updateFactoryRuleDtoRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      organizationId: raw['organizationId'],
      name: raw['name'],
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
  ['organizationId'],
);
