import * as core from '../../core';

export interface RuleConditions {
  /** Where the run came from, as its trigger records it, such as `github`, `linear`, `session` or `automation`; `schedule` for an automatic start with no trigger, `manual` for a person's. Lower case. */
  sources: string[];
  /** Labels on the issue or ticket that started the run, compared without regard to case. */
  labels: string[];
  /** `owner/name` repositories the run works on. Lower case. */
  repositories: string[];
}

/**
 * Cast schema for the RuleConditions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const ruleConditions = core.cast.identity<RuleConditions>();

/**
 * Cast schema for mapping API responses to the RuleConditions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const ruleConditionsResponse = core.cast.object(
  (raw: any): any => {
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
  },
  ['sources', 'labels', 'repositories'],
);

/**
 * Cast schema for mapping the RuleConditions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const ruleConditionsRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { sources: raw['sources'], labels: raw['labels'], repositories: raw['repositories'] };
  },
  ['sources', 'labels', 'repositories'],
);
