import * as core from '../../../../core';
import { FactorySkillOrganizationDto } from '../client/requests/FactorySkillOrganizationDto';

export type { FactorySkillOrganizationDto };

/**
 * Cast schema for the FactorySkillOrganizationDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const factorySkillOrganizationDto = core.cast.identity<FactorySkillOrganizationDto>();

/**
 * Cast schema for mapping API responses to the FactorySkillOrganizationDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const factorySkillOrganizationDtoResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['organizationId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, organizationId: raw['organizationId'] };
  },
  ['organizationId'],
);

/**
 * Cast schema for mapping the FactorySkillOrganizationDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const factorySkillOrganizationDtoRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { organizationId: raw['organizationId'] };
  },
  ['organizationId'],
);
