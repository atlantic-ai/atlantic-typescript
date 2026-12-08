import * as core from '../../../../core';
import { PromoteFactoryWikiDto } from '../client/requests/PromoteFactoryWikiDto';

export type { PromoteFactoryWikiDto };

/**
 * Cast schema for the PromoteFactoryWikiDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const promoteFactoryWikiDto = core.cast.identity<PromoteFactoryWikiDto>();

/**
 * Cast schema for mapping API responses to the PromoteFactoryWikiDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const promoteFactoryWikiDtoResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['organizationId', 'rationale']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, organizationId: raw['organizationId'], rationale: raw['rationale'] };
  },
  ['organizationId', 'rationale'],
);

/**
 * Cast schema for mapping the PromoteFactoryWikiDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const promoteFactoryWikiDtoRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { organizationId: raw['organizationId'], rationale: raw['rationale'] };
  },
  ['organizationId', 'rationale'],
);
