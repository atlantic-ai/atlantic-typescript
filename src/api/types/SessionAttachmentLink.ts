import * as core from '../../core';

export interface SessionAttachmentLink {
  /** Downloads the file. Valid for a few minutes. */
  url: string;
}

/**
 * Cast schema for the SessionAttachmentLink model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionAttachmentLink = core.cast.identity<SessionAttachmentLink>();

/**
 * Cast schema for mapping API responses to the SessionAttachmentLink application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionAttachmentLinkResponse = core.cast.object(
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
 * Cast schema for mapping the SessionAttachmentLink application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionAttachmentLinkRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { url: raw['url'] };
  },
  ['url'],
);
