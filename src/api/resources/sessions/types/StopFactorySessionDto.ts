import * as core from '../../../../core';
import { StopFactorySessionDto } from '../client/requests/StopFactorySessionDto';

export type { StopFactorySessionDto };

/**
 * Cast schema for the StopFactorySessionDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const stopFactorySessionDto = core.cast.identity<StopFactorySessionDto>();

/**
 * Cast schema for mapping API responses to the StopFactorySessionDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const stopFactorySessionDtoResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['turnId']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras, turnId: raw['turnId'] };
}, []);

/**
 * Cast schema for mapping the StopFactorySessionDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const stopFactorySessionDtoRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { turnId: raw['turnId'] };
}, []);
