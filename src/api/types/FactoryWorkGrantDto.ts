import * as core from '../../core';
import {
  FactoryWorkGrantDtoPrincipalType,
  factoryWorkGrantDtoPrincipalType,
} from './FactoryWorkGrantDtoPrincipalType';
import { FactoryWorkGrantDtoAccess, factoryWorkGrantDtoAccess } from './FactoryWorkGrantDtoAccess';

export interface FactoryWorkGrantDto {
  principalType: FactoryWorkGrantDtoPrincipalType;
  /** The member's user id, or the group's id. */
  principalId: string;
  /** `view` reads it; `edit` also acts on it. */
  access: FactoryWorkGrantDtoAccess;
}

export namespace FactoryWorkGrantDto {
  export type PrincipalType = FactoryWorkGrantDtoPrincipalType;
  export const PrincipalType = FactoryWorkGrantDtoPrincipalType;
  export type Access = FactoryWorkGrantDtoAccess;
  export const Access = FactoryWorkGrantDtoAccess;
}

/**
 * Cast schema for the FactoryWorkGrantDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const factoryWorkGrantDto = core.cast.identity<FactoryWorkGrantDto>();

/**
 * Cast schema for mapping API responses to the FactoryWorkGrantDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const factoryWorkGrantDtoResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['principalType', 'principalId', 'access']);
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
      access: raw['access'],
    };
  },
  ['principalType', 'principalId', 'access'],
);

/**
 * Cast schema for mapping the FactoryWorkGrantDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const factoryWorkGrantDtoRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      principalType: raw['principalType'],
      principalId: raw['principalId'],
      access: raw['access'],
    };
  },
  ['principalType', 'principalId', 'access'],
);
