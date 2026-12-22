import * as core from '../../core';
import {
  FactoryWorkGrantDto,
  factoryWorkGrantDto,
  factoryWorkGrantDtoRequest,
  factoryWorkGrantDtoResponse,
} from './FactoryWorkGrantDto';

export interface ReplaceFactoryWorkGrantsDto {
  /** Every member and group it is shared with; anyone left out loses access. An empty list removes every share. */
  grants: FactoryWorkGrantDto[];
}

/**
 * Cast schema for the ReplaceFactoryWorkGrantsDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const replaceFactoryWorkGrantsDto = core.cast.identity<ReplaceFactoryWorkGrantsDto>();

/**
 * Cast schema for mapping API responses to the ReplaceFactoryWorkGrantsDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const replaceFactoryWorkGrantsDtoResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['grants']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      grants: Array.isArray(raw['grants'])
        ? (raw['grants'] as any[]).map((v: any) =>
            v == null ? v : factoryWorkGrantDtoResponse.parse(v),
          )
        : (raw['grants'] as any),
    };
  },
  ['grants'],
);

/**
 * Cast schema for mapping the ReplaceFactoryWorkGrantsDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const replaceFactoryWorkGrantsDtoRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      grants: Array.isArray(raw['grants'])
        ? (raw['grants'] as any[]).map((v: any) =>
            v == null ? v : factoryWorkGrantDtoRequest.parse(v),
          )
        : (raw['grants'] as any),
    };
  },
  ['grants'],
);
