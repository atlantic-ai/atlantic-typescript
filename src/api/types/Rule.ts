import * as core from '../../core';
import {
  RuleConditions,
  ruleConditions,
  ruleConditionsRequest,
  ruleConditionsResponse,
} from './RuleConditions';
import { RuleCapability, ruleCapability } from './RuleCapability';

export interface Rule {
  id: string;
  name: string;
  /** A disabled rule applies to no new run and merges nothing. */
  enabled: boolean;
  conditions: RuleConditions;
  /** Given to every matching run as an instruction. */
  instructions: string | null;
  /** Merge the pull requests of matching runs that succeed, once every check passes, for as long as the rule stays enabled with auto-merge on. */
  autoMerge: boolean;
  /** Check or status names that must also be present and passing before an automatic merge. */
  requiredChecks: string[];
  /** Since when the rule merges: a pull request opened earlier is left for a person. Set again when auto-merge is turned on or its conditions or required checks change. Null while auto-merge is off. */
  autoMergeSince: string | null;
  /** The tier a matching run starts at when nobody chose one. `auto` lets the run size the problem itself. When several matching rules name one, the highest tier wins. */
  capability: RuleCapability | null;
  createdByUserId: string;
  createdAt: string;
  updatedAt: string;
}

export namespace Rule {
  export type Capability = RuleCapability;
  export const Capability = RuleCapability;
}

/**
 * Cast schema for the Rule model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const rule = core.cast.identity<Rule>();

/**
 * Cast schema for mapping API responses to the Rule application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const ruleResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'name',
      'enabled',
      'conditions',
      'instructions',
      'autoMerge',
      'requiredChecks',
      'autoMergeSince',
      'capability',
      'createdByUserId',
      'createdAt',
      'updatedAt',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      id: raw['id'],
      name: raw['name'],
      enabled: raw['enabled'],
      conditions:
        raw['conditions'] == null
          ? raw['conditions']
          : ruleConditionsResponse.parse(raw['conditions']),
      instructions: raw['instructions'],
      autoMerge: raw['autoMerge'],
      requiredChecks: raw['requiredChecks'],
      autoMergeSince: raw['autoMergeSince'],
      capability: raw['capability'],
      createdByUserId: raw['createdByUserId'],
      createdAt: raw['createdAt'],
      updatedAt: raw['updatedAt'],
    };
  },
  [
    'id',
    'name',
    'enabled',
    'conditions',
    'instructions',
    'autoMerge',
    'requiredChecks',
    'autoMergeSince',
    'capability',
    'createdByUserId',
    'createdAt',
    'updatedAt',
  ],
);

/**
 * Cast schema for mapping the Rule application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const ruleRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      name: raw['name'],
      enabled: raw['enabled'],
      conditions:
        raw['conditions'] == null
          ? raw['conditions']
          : ruleConditionsRequest.parse(raw['conditions']),
      instructions: raw['instructions'],
      autoMerge: raw['autoMerge'],
      requiredChecks: raw['requiredChecks'],
      autoMergeSince: raw['autoMergeSince'],
      capability: raw['capability'],
      createdByUserId: raw['createdByUserId'],
      createdAt: raw['createdAt'],
      updatedAt: raw['updatedAt'],
    };
  },
  [
    'id',
    'name',
    'enabled',
    'conditions',
    'instructions',
    'autoMerge',
    'requiredChecks',
    'autoMergeSince',
    'capability',
    'createdByUserId',
    'createdAt',
    'updatedAt',
  ],
);
