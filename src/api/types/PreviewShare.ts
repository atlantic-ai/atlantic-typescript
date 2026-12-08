import * as core from '../../core';

export interface PreviewShare {
  id: string;
  /** The link to send. */
  url: string;
  createdByUserId: string;
  createdAt: string;
  /** When the link stops working. */
  expiresAt: string;
}

/**
 * Cast schema for the PreviewShare model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const previewShare = core.cast.identity<PreviewShare>();

/**
 * Cast schema for mapping API responses to the PreviewShare application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const previewShareResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'url',
      'createdByUserId',
      'createdAt',
      'expiresAt',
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
      url: raw['url'],
      createdByUserId: raw['createdByUserId'],
      createdAt: raw['createdAt'],
      expiresAt: raw['expiresAt'],
    };
  },
  ['id', 'url', 'createdByUserId', 'createdAt', 'expiresAt'],
);

/**
 * Cast schema for mapping the PreviewShare application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const previewShareRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      url: raw['url'],
      createdByUserId: raw['createdByUserId'],
      createdAt: raw['createdAt'],
      expiresAt: raw['expiresAt'],
    };
  },
  ['id', 'url', 'createdByUserId', 'createdAt', 'expiresAt'],
);
