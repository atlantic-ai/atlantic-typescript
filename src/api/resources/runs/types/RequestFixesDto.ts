import * as core from '../../../../core';
import { RequestFixesDto } from '../client/requests/RequestFixesDto';

export type { RequestFixesDto };

/**
 * Cast schema for the RequestFixesDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const requestFixesDto = core.cast.identity<RequestFixesDto>();

/**
 * Cast schema for mapping API responses to the RequestFixesDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const requestFixesDtoResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['guidance']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras, guidance: raw['guidance'] };
}, []);

/**
 * Cast schema for mapping the RequestFixesDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const requestFixesDtoRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { guidance: raw['guidance'] };
}, []);
