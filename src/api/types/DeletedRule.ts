import * as core from '../../core';

export interface DeletedRule {
  id: string;
  name: string;
}

/**
 * Cast schema for the DeletedRule model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const deletedRule = core.cast.identity<DeletedRule>();

/**
 * Cast schema for mapping API responses to the DeletedRule application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const deletedRuleResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['id', 'name']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, id: raw['id'], name: raw['name'] };
  },
  ['id', 'name'],
);

/**
 * Cast schema for mapping the DeletedRule application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const deletedRuleRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { id: raw['id'], name: raw['name'] };
  },
  ['id', 'name'],
);
