import * as core from '../../core';
import {
  SkillMetadata,
  skillMetadata,
  skillMetadataRequest,
  skillMetadataResponse,
} from './SkillMetadata';

export interface FactorySkillContentDto {
  metadata?: SkillMetadata;
  /** The skill in SKILL.md form: optional YAML frontmatter between `---`
lines, then the instructions. 100,000 characters at most. */
  content: string;
  /** The skill's name. Required here or in the frontmatter. */
  name?: string;
  /** What the skill is for. */
  description?: string;
  /** A category to group it under; `Custom` when none is given. */
  category?: string;
  /** The organization the skill belongs to or is installed in. */
  organizationId: string;
}

/**
 * Cast schema for the FactorySkillContentDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const factorySkillContentDto = core.cast.identity<FactorySkillContentDto>();

/**
 * Cast schema for mapping API responses to the FactorySkillContentDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const factorySkillContentDtoResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'metadata',
      'content',
      'name',
      'description',
      'category',
      'organizationId',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      metadata:
        raw['metadata'] == null ? raw['metadata'] : skillMetadataResponse.parse(raw['metadata']),
      content: raw['content'],
      name: raw['name'],
      description: raw['description'],
      category: raw['category'],
      organizationId: raw['organizationId'],
    };
  },
  ['content', 'organizationId'],
);

/**
 * Cast schema for mapping the FactorySkillContentDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const factorySkillContentDtoRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      metadata:
        raw['metadata'] == null ? raw['metadata'] : skillMetadataRequest.parse(raw['metadata']),
      content: raw['content'],
      name: raw['name'],
      description: raw['description'],
      category: raw['category'],
      organizationId: raw['organizationId'],
    };
  },
  ['content', 'organizationId'],
);
