import * as core from '../../../../core';
import {
  DeleteFactoryWikiDtoConfirmation,
  deleteFactoryWikiDtoConfirmation,
} from './DeleteFactoryWikiDtoConfirmation';
import { DeleteFactoryWikiDto } from '../client/requests/DeleteFactoryWikiDto';

export type { DeleteFactoryWikiDto };

/**
 * Cast schema for the DeleteFactoryWikiDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const deleteFactoryWikiDto = core.cast.identity<DeleteFactoryWikiDto>();

/**
 * Cast schema for mapping API responses to the DeleteFactoryWikiDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const deleteFactoryWikiDtoResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['confirmation']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, confirmation: raw['confirmation'] };
  },
  ['confirmation'],
);

/**
 * Cast schema for mapping the DeleteFactoryWikiDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const deleteFactoryWikiDtoRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { confirmation: raw['confirmation'] };
  },
  ['confirmation'],
);
