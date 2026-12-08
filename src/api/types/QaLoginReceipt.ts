import * as core from '../../core';

export interface QaLoginReceipt {
  /** Always true. */
  accepted: boolean;
  /** The repository the login was stored for. */
  repo: string;
  /** True when the run had stopped waiting for a login and now continues. */
  resumed: boolean;
}

/**
 * Cast schema for the QaLoginReceipt model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const qaLoginReceipt = core.cast.identity<QaLoginReceipt>();

/**
 * Cast schema for mapping API responses to the QaLoginReceipt application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const qaLoginReceiptResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['accepted', 'repo', 'resumed']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, accepted: raw['accepted'], repo: raw['repo'], resumed: raw['resumed'] };
  },
  ['accepted', 'repo', 'resumed'],
);

/**
 * Cast schema for mapping the QaLoginReceipt application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const qaLoginReceiptRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { accepted: raw['accepted'], repo: raw['repo'], resumed: raw['resumed'] };
  },
  ['accepted', 'repo', 'resumed'],
);
