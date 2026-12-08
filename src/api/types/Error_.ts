import * as core from '../../core';
import {
  ErrorMessage,
  errorMessage,
  errorMessageRequest,
  errorMessageResponse,
} from './ErrorMessage';

export const error_ = core.cast.identity<Error_>();

export interface Error_ {
  statusCode: number;
  message: ErrorMessage;
  error?: string;
}

export const errorResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['statusCode', 'message', 'error']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      statusCode: raw['statusCode'],
      message: raw['message'],
      error: raw['error'],
    };
  },
  ['statusCode', 'message'],
);

export const errorRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { statusCode: raw['statusCode'], message: raw['message'], error: raw['error'] };
  },
  ['statusCode', 'message'],
);

export namespace Error_ {
  export type Message = ErrorMessage;
}
