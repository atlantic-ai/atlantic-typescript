import * as core from '../../core';

export interface SessionUploadGrant {
  /** Send the file’s bytes here with `PUT`. Valid for a few minutes. */
  url: string;
  /** Headers the `PUT` must carry, exactly as given, with `Content-Length` equal to the size you declared. */
  headers: Record<string, string>;
}

/**
 * Cast schema for the SessionUploadGrant model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionUploadGrant = core.cast.identity<SessionUploadGrant>();

/**
 * Cast schema for mapping API responses to the SessionUploadGrant application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionUploadGrantResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['url', 'headers']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, url: raw['url'], headers: raw['headers'] };
  },
  ['url', 'headers'],
);

/**
 * Cast schema for mapping the SessionUploadGrant application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionUploadGrantRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { url: raw['url'], headers: raw['headers'] };
  },
  ['url', 'headers'],
);
