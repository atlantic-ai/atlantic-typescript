import * as core from '../../core';
import {
  SkillMetadataRequirementsItem,
  skillMetadataRequirementsItem,
} from './SkillMetadataRequirementsItem';
import { SkillSource, skillSource, skillSourceRequest, skillSourceResponse } from './SkillSource';
import { SkillMetadataRequirements } from './SkillMetadataRequirements';

export interface SkillMetadata {
  tags: string[];
  /** What the skill needs to be useful. */
  requirements: SkillMetadataRequirementsItem[];
  /** Where the skill’s guidance comes from. */
  sources: SkillSource[];
  /** Set by Atlantic on skills it curates. */
  curated?: boolean;
  /** Set by Atlantic: where a curated skill is recommended, lowest first. */
  rank?: number;
}

export namespace SkillMetadata {
  export type Requirements = SkillMetadataRequirements;
  export namespace Requirements {
    export type Item = SkillMetadataRequirementsItem;
    export const Item = SkillMetadataRequirementsItem;
  }
}

/**
 * Cast schema for the SkillMetadata model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const skillMetadata = core.cast.identity<SkillMetadata>();

/**
 * Cast schema for mapping API responses to the SkillMetadata application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const skillMetadataResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['tags', 'requirements', 'sources', 'curated', 'rank']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      tags: raw['tags'],
      requirements: raw['requirements'],
      sources: Array.isArray(raw['sources'])
        ? (raw['sources'] as any[]).map((v: any) => (v == null ? v : skillSourceResponse.parse(v)))
        : (raw['sources'] as any),
      curated: raw['curated'],
      rank: raw['rank'],
    };
  },
  ['tags', 'requirements', 'sources'],
);

/**
 * Cast schema for mapping the SkillMetadata application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const skillMetadataRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      tags: raw['tags'],
      requirements: raw['requirements'],
      sources: Array.isArray(raw['sources'])
        ? (raw['sources'] as any[]).map((v: any) => (v == null ? v : skillSourceRequest.parse(v)))
        : (raw['sources'] as any),
      curated: raw['curated'],
      rank: raw['rank'],
    };
  },
  ['tags', 'requirements', 'sources'],
);
