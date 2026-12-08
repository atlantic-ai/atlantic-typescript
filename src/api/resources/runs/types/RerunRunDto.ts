import * as core from '../../../../core';
import { RerunRunDtoCapability, rerunRunDtoCapability } from './RerunRunDtoCapability';
import { RerunRunDto } from '../client/requests/RerunRunDto';

export type { RerunRunDto };

/**
 * Cast schema for the RerunRunDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const rerunRunDto = core.cast.identity<RerunRunDto>();

/**
 * Cast schema for mapping API responses to the RerunRunDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const rerunRunDtoResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['streamId', 'capability']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, streamId: raw['streamId'], capability: raw['capability'] };
  },
  ['streamId'],
);

/**
 * Cast schema for mapping the RerunRunDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const rerunRunDtoRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { streamId: raw['streamId'], capability: raw['capability'] };
  },
  ['streamId'],
);
