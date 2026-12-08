import * as core from '../../core';

/**
 * Cast schema for the ErrorMessage model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const errorMessage = core.cast.identity<ErrorMessage>();

export type ErrorMessage = string | string[];

export const errorMessageResponse = core.cast.identity<ErrorMessage>();

export const errorMessageRequest = core.cast.identity<ErrorMessage>();
