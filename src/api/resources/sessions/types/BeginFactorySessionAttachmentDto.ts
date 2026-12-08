import * as core from '../../../../core';

export interface BeginFactorySessionAttachmentDto {
  /** Organization the file is attached in */
  organizationId: string;
  /** The file’s own name, shown to members */
  name: string;
  /** The file’s exact size; the upload must send this many bytes */
  bytes: number;
}

/**
 * Cast schema for the BeginFactorySessionAttachmentDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const beginFactorySessionAttachmentDto =
  core.cast.identity<BeginFactorySessionAttachmentDto>();

/**
 * Cast schema for mapping API responses to the BeginFactorySessionAttachmentDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const beginFactorySessionAttachmentDtoResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['organizationId', 'name', 'bytes']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      organizationId: raw['organizationId'],
      name: raw['name'],
      bytes: raw['bytes'],
    };
  },
  ['organizationId', 'name', 'bytes'],
);

/**
 * Cast schema for mapping the BeginFactorySessionAttachmentDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const beginFactorySessionAttachmentDtoRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { organizationId: raw['organizationId'], name: raw['name'], bytes: raw['bytes'] };
  },
  ['organizationId', 'name', 'bytes'],
);
