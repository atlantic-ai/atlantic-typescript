import * as core from '../../../../core';
import { SendFactorySessionMessageDto } from '../client/requests/SendFactorySessionMessageDto';

export type { SendFactorySessionMessageDto };

/**
 * Cast schema for the SendFactorySessionMessageDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sendFactorySessionMessageDto = core.cast.identity<SendFactorySessionMessageDto>();

/**
 * Cast schema for mapping API responses to the SendFactorySessionMessageDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sendFactorySessionMessageDtoResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['body', 'attachmentIds']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, body: raw['body'], attachmentIds: raw['attachmentIds'] };
  },
  ['body'],
);

/**
 * Cast schema for mapping the SendFactorySessionMessageDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sendFactorySessionMessageDtoRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { body: raw['body'], attachmentIds: raw['attachmentIds'] };
  },
  ['body'],
);
