import * as core from '../../../../core';
import { UploadImageForMessageRequest } from '../client/requests/UploadImageForMessageRequest';

export type { UploadImageForMessageRequest };

/**
 * Cast schema for the UploadImageForMessageRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const uploadImageForMessageRequest = core.cast.identity<UploadImageForMessageRequest>();

/**
 * Cast schema for mapping API responses to the UploadImageForMessageRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const uploadImageForMessageRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['file']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, file: raw['file'] };
  },
  ['file'],
);

/**
 * Cast schema for mapping the UploadImageForMessageRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const uploadImageForMessageRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { file: raw['file'] };
  },
  ['file'],
);
