import * as core from '../../core';

export interface WikiEntryDeleted {
  success: boolean;
}

/**
 * Cast schema for the WikiEntryDeleted model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const wikiEntryDeleted = core.cast.identity<WikiEntryDeleted>();

/**
 * Cast schema for mapping API responses to the WikiEntryDeleted application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const wikiEntryDeletedResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['success']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, success: raw['success'] };
  },
  ['success'],
);

/**
 * Cast schema for mapping the WikiEntryDeleted application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const wikiEntryDeletedRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { success: raw['success'] };
  },
  ['success'],
);
