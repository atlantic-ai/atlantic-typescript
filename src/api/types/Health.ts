import * as core from '../../core';

export interface Health {
  status: string;
  service: string;
  /** The commit the API was released from. */
  release?: string;
  /** Seconds since this API process started. */
  uptime: number;
  timestamp: string;
}

/**
 * Cast schema for the Health model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const health = core.cast.identity<Health>();

/**
 * Cast schema for mapping API responses to the Health application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const healthResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['status', 'service', 'release', 'uptime', 'timestamp']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      status: raw['status'],
      service: raw['service'],
      release: raw['release'],
      uptime: raw['uptime'],
      timestamp: raw['timestamp'],
    };
  },
  ['status', 'service', 'uptime', 'timestamp'],
);

/**
 * Cast schema for mapping the Health application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const healthRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      status: raw['status'],
      service: raw['service'],
      release: raw['release'],
      uptime: raw['uptime'],
      timestamp: raw['timestamp'],
    };
  },
  ['status', 'service', 'uptime', 'timestamp'],
);
