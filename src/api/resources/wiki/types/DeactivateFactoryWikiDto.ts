import * as core from '../../../../core';
import { DeactivateFactoryWikiDto } from '../client/requests/DeactivateFactoryWikiDto';

export type { DeactivateFactoryWikiDto };

/**
 * Cast schema for the DeactivateFactoryWikiDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const deactivateFactoryWikiDto = core.cast.identity<DeactivateFactoryWikiDto>();

/**
 * Cast schema for mapping API responses to the DeactivateFactoryWikiDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const deactivateFactoryWikiDtoResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['organizationId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, organizationId: raw['organizationId'] };
  },
  ['organizationId'],
);

/**
 * Cast schema for mapping the DeactivateFactoryWikiDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const deactivateFactoryWikiDtoRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { organizationId: raw['organizationId'] };
  },
  ['organizationId'],
);
