import * as core from '../../../../core';
import { FactorySkillInstallationDto } from '../client/requests/FactorySkillInstallationDto';

export type { FactorySkillInstallationDto };

/**
 * Cast schema for the FactorySkillInstallationDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const factorySkillInstallationDto = core.cast.identity<FactorySkillInstallationDto>();

/**
 * Cast schema for mapping API responses to the FactorySkillInstallationDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const factorySkillInstallationDtoResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['organizationId', 'enabled']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, organizationId: raw['organizationId'], enabled: raw['enabled'] };
  },
  ['organizationId', 'enabled'],
);

/**
 * Cast schema for mapping the FactorySkillInstallationDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const factorySkillInstallationDtoRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { organizationId: raw['organizationId'], enabled: raw['enabled'] };
  },
  ['organizationId', 'enabled'],
);
