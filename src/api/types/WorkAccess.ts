import * as core from '../../core';
import { WorkAccessVisibility, workAccessVisibility } from './WorkAccessVisibility';
import { WorkAccessOrgAccess, workAccessOrgAccess } from './WorkAccessOrgAccess';
import {
  WorkAccessGrant,
  workAccessGrant,
  workAccessGrantRequest,
  workAccessGrantResponse,
} from './WorkAccessGrant';

export interface WorkAccess {
  /** `org`: everyone in the organization. `private` and `groups`: its creator and the members and groups in `grants`. */
  visibility: WorkAccessVisibility;
  /** What the organization may do while it is `org`. */
  orgAccess: WorkAccessOrgAccess;
  /** The organization locked sharing: only someone who may change its settings can change it. */
  locked: boolean;
  /** Whether you may change who sees it. */
  canChange: boolean;
  grants: WorkAccessGrant[];
}

export namespace WorkAccess {
  export type Visibility = WorkAccessVisibility;
  export const Visibility = WorkAccessVisibility;
  export type OrgAccess = WorkAccessOrgAccess;
  export const OrgAccess = WorkAccessOrgAccess;
}

/**
 * Cast schema for the WorkAccess model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const workAccess = core.cast.identity<WorkAccess>();

/**
 * Cast schema for mapping API responses to the WorkAccess application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const workAccessResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'visibility',
      'orgAccess',
      'locked',
      'canChange',
      'grants',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      visibility: raw['visibility'],
      orgAccess: raw['orgAccess'],
      locked: raw['locked'],
      canChange: raw['canChange'],
      grants: Array.isArray(raw['grants'])
        ? (raw['grants'] as any[]).map((v: any) =>
            v == null ? v : workAccessGrantResponse.parse(v),
          )
        : (raw['grants'] as any),
    };
  },
  ['visibility', 'orgAccess', 'locked', 'canChange', 'grants'],
);

/**
 * Cast schema for mapping the WorkAccess application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const workAccessRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      visibility: raw['visibility'],
      orgAccess: raw['orgAccess'],
      locked: raw['locked'],
      canChange: raw['canChange'],
      grants: Array.isArray(raw['grants'])
        ? (raw['grants'] as any[]).map((v: any) =>
            v == null ? v : workAccessGrantRequest.parse(v),
          )
        : (raw['grants'] as any),
    };
  },
  ['visibility', 'orgAccess', 'locked', 'canChange', 'grants'],
);
