import * as core from '../../core';
import {
  UpdateFactoryWorkAccessDtoVisibility,
  updateFactoryWorkAccessDtoVisibility,
} from './UpdateFactoryWorkAccessDtoVisibility';
import {
  UpdateFactoryWorkAccessDtoOrgAccess,
  updateFactoryWorkAccessDtoOrgAccess,
} from './UpdateFactoryWorkAccessDtoOrgAccess';

export interface UpdateFactoryWorkAccessDto {
  /** `org`: everyone in the organization sees it. `private`: only its creator and the people and groups it is shared with. `groups`: the same, meant for sharing with groups. */
  visibility?: UpdateFactoryWorkAccessDtoVisibility;
  /** What the organization may do while the visibility is `org`: `edit` (act on it) or `view` (only read it). */
  orgAccess?: UpdateFactoryWorkAccessDtoOrgAccess;
}

export namespace UpdateFactoryWorkAccessDto {
  export type Visibility = UpdateFactoryWorkAccessDtoVisibility;
  export const Visibility = UpdateFactoryWorkAccessDtoVisibility;
  export type OrgAccess = UpdateFactoryWorkAccessDtoOrgAccess;
  export const OrgAccess = UpdateFactoryWorkAccessDtoOrgAccess;
}

/**
 * Cast schema for the UpdateFactoryWorkAccessDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const updateFactoryWorkAccessDto = core.cast.identity<UpdateFactoryWorkAccessDto>();

/**
 * Cast schema for mapping API responses to the UpdateFactoryWorkAccessDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const updateFactoryWorkAccessDtoResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['visibility', 'orgAccess']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras, visibility: raw['visibility'], orgAccess: raw['orgAccess'] };
}, []);

/**
 * Cast schema for mapping the UpdateFactoryWorkAccessDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const updateFactoryWorkAccessDtoRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { visibility: raw['visibility'], orgAccess: raw['orgAccess'] };
}, []);
