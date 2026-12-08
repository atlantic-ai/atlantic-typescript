import * as core from '../../core';

export interface SessionAttachment {
  id: string;
  /** The file’s name. */
  name: string;
  /** What the file’s bytes are, read from the bytes themselves once the upload is complete. `application/octet-stream` until then. */
  mediaType: string;
  /** Size in bytes. `0` until the upload is complete. */
  bytes: number;
}

/**
 * Cast schema for the SessionAttachment model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionAttachment = core.cast.identity<SessionAttachment>();

/**
 * Cast schema for mapping API responses to the SessionAttachment application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionAttachmentResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['id', 'name', 'mediaType', 'bytes']);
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
      mediaType: raw['mediaType'],
      bytes: raw['bytes'],
    };
  },
  ['id', 'name', 'mediaType', 'bytes'],
);

/**
 * Cast schema for mapping the SessionAttachment application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionAttachmentRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { id: raw['id'], name: raw['name'], mediaType: raw['mediaType'], bytes: raw['bytes'] };
  },
  ['id', 'name', 'mediaType', 'bytes'],
);
