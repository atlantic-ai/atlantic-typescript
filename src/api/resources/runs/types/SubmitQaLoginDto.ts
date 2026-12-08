import * as core from '../../../../core';
import { SubmitQaLoginDto } from '../client/requests/SubmitQaLoginDto';

export type { SubmitQaLoginDto };

/**
 * Cast schema for the SubmitQaLoginDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const submitQaLoginDto = core.cast.identity<SubmitQaLoginDto>();

/**
 * Cast schema for mapping API responses to the SubmitQaLoginDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const submitQaLoginDtoResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['email', 'password']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, email: raw['email'], password: raw['password'] };
  },
  ['email', 'password'],
);

/**
 * Cast schema for mapping the SubmitQaLoginDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const submitQaLoginDtoRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { email: raw['email'], password: raw['password'] };
  },
  ['email', 'password'],
);
