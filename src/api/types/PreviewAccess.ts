import * as core from '../../core';

export interface PreviewAccess {
  /** Open this address in a browser within a minute: it signs the browser in to the preview and lands on the path asked for. */
  url: string;
}

/**
 * Cast schema for the PreviewAccess model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const previewAccess = core.cast.identity<PreviewAccess>();

/**
 * Cast schema for mapping API responses to the PreviewAccess application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const previewAccessResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['url']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, url: raw['url'] };
  },
  ['url'],
);

/**
 * Cast schema for mapping the PreviewAccess application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const previewAccessRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { url: raw['url'] };
  },
  ['url'],
);
