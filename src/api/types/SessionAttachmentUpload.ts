import * as core from '../../core';
import {
  SessionAttachment,
  sessionAttachment,
  sessionAttachmentRequest,
  sessionAttachmentResponse,
} from './SessionAttachment';
import {
  SessionUploadGrant,
  sessionUploadGrant,
  sessionUploadGrantRequest,
  sessionUploadGrantResponse,
} from './SessionUploadGrant';

export interface SessionAttachmentUpload {
  attachment: SessionAttachment;
  upload: SessionUploadGrant;
}

/**
 * Cast schema for the SessionAttachmentUpload model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionAttachmentUpload = core.cast.identity<SessionAttachmentUpload>();

/**
 * Cast schema for mapping API responses to the SessionAttachmentUpload application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionAttachmentUploadResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['attachment', 'upload']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      attachment:
        raw['attachment'] == null
          ? raw['attachment']
          : sessionAttachmentResponse.parse(raw['attachment']),
      upload:
        raw['upload'] == null ? raw['upload'] : sessionUploadGrantResponse.parse(raw['upload']),
    };
  },
  ['attachment', 'upload'],
);

/**
 * Cast schema for mapping the SessionAttachmentUpload application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionAttachmentUploadRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      attachment:
        raw['attachment'] == null
          ? raw['attachment']
          : sessionAttachmentRequest.parse(raw['attachment']),
      upload:
        raw['upload'] == null ? raw['upload'] : sessionUploadGrantRequest.parse(raw['upload']),
    };
  },
  ['attachment', 'upload'],
);
