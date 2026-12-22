import * as core from '../../core';
import {
  WorkAccessGrantPrincipalType,
  workAccessGrantPrincipalType,
} from './WorkAccessGrantPrincipalType';
import { WorkAccessGrantAccess, workAccessGrantAccess } from './WorkAccessGrantAccess';

export interface WorkAccessGrant {
  principalType: WorkAccessGrantPrincipalType;
  principalId: string;
  /** The member's name or email address, or the group's name. Null when it is no longer known. */
  name: string | null;
  access: WorkAccessGrantAccess;
}

export namespace WorkAccessGrant {
  export type PrincipalType = WorkAccessGrantPrincipalType;
  export const PrincipalType = WorkAccessGrantPrincipalType;
  export type Access = WorkAccessGrantAccess;
  export const Access = WorkAccessGrantAccess;
}

/**
 * Cast schema for the WorkAccessGrant model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const workAccessGrant = core.cast.identity<WorkAccessGrant>();

/**
 * Cast schema for mapping API responses to the WorkAccessGrant application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const workAccessGrantResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['principalType', 'principalId', 'name', 'access']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      principalType: raw['principalType'],
      principalId: raw['principalId'],
      name: raw['name'],
      access: raw['access'],
    };
  },
  ['principalType', 'principalId', 'name', 'access'],
);

/**
 * Cast schema for mapping the WorkAccessGrant application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const workAccessGrantRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      principalType: raw['principalType'],
      principalId: raw['principalId'],
      name: raw['name'],
      access: raw['access'],
    };
  },
  ['principalType', 'principalId', 'name', 'access'],
);
