import * as core from '../../core';

export interface SkillInstallation {
  id: string;
  /** Whether the agent may use the skill in this organization’s work. */
  enabled: boolean;
  installedAt: string;
}

/**
 * Cast schema for the SkillInstallation model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const skillInstallation = core.cast.identity<SkillInstallation>();

/**
 * Cast schema for mapping API responses to the SkillInstallation application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const skillInstallationResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['id', 'enabled', 'installedAt']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, id: raw['id'], enabled: raw['enabled'], installedAt: raw['installedAt'] };
  },
  ['id', 'enabled', 'installedAt'],
);

/**
 * Cast schema for mapping the SkillInstallation application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const skillInstallationRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { id: raw['id'], enabled: raw['enabled'], installedAt: raw['installedAt'] };
  },
  ['id', 'enabled', 'installedAt'],
);
