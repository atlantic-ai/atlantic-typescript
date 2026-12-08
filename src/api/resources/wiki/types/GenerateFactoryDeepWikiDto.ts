import * as core from '../../../../core';

export interface GenerateFactoryDeepWikiDto {
  /** The organization the repository belongs to. */
  organizationId: string;
  /** The repository, as `owner/repo`. */
  repository: string;
}

/**
 * Cast schema for the GenerateFactoryDeepWikiDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const generateFactoryDeepWikiDto = core.cast.identity<GenerateFactoryDeepWikiDto>();

/**
 * Cast schema for mapping API responses to the GenerateFactoryDeepWikiDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const generateFactoryDeepWikiDtoResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['organizationId', 'repository']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, organizationId: raw['organizationId'], repository: raw['repository'] };
  },
  ['organizationId', 'repository'],
);

/**
 * Cast schema for mapping the GenerateFactoryDeepWikiDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const generateFactoryDeepWikiDtoRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { organizationId: raw['organizationId'], repository: raw['repository'] };
  },
  ['organizationId', 'repository'],
);
