import * as core from '../../core';

export interface FactoryRuleConditionsDto {
  /** Where the run came from, such as `github`, `linear`, `session` or
`automation`; `schedule` for an automatic start with no trigger,
`manual` for a person's. Any of them. */
  sources?: string[];
  /** Labels on the issue or ticket that started the run. Any of them. */
  labels?: string[];
  /** `owner/name` repositories the run works on, among those the organization
works on. Any of them. */
  repositories?: string[];
}

/**
 * Cast schema for the FactoryRuleConditionsDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const factoryRuleConditionsDto = core.cast.identity<FactoryRuleConditionsDto>();

/**
 * Cast schema for mapping API responses to the FactoryRuleConditionsDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const factoryRuleConditionsDtoResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['sources', 'labels', 'repositories']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    sources: raw['sources'],
    labels: raw['labels'],
    repositories: raw['repositories'],
  };
}, []);

/**
 * Cast schema for mapping the FactoryRuleConditionsDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const factoryRuleConditionsDtoRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { sources: raw['sources'], labels: raw['labels'], repositories: raw['repositories'] };
}, []);
