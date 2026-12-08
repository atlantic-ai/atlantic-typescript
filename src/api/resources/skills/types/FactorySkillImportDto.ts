import * as core from '../../../../core';
import {
  SkillMetadata,
  skillMetadata,
  skillMetadataRequest,
  skillMetadataResponse,
} from '../../../types/SkillMetadata';

export interface FactorySkillImportDto {
  metadata?: SkillMetadata;
  /** The SKILL.md file's text. Required unless `content` is sent instead. */
  markdown?: string;
  /** The same text as `markdown`, under the name `POST /skills` uses. */
  content?: string;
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
 * Cast schema for the FactorySkillImportDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const factorySkillImportDto = core.cast.identity<FactorySkillImportDto>();

/**
 * Cast schema for mapping API responses to the FactorySkillImportDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const factorySkillImportDtoResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'metadata',
      'markdown',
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
      markdown: raw['markdown'],
      content: raw['content'],
      name: raw['name'],
      description: raw['description'],
      category: raw['category'],
      organizationId: raw['organizationId'],
    };
  },
  ['organizationId'],
);

/**
 * Cast schema for mapping the FactorySkillImportDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const factorySkillImportDtoRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      metadata:
        raw['metadata'] == null ? raw['metadata'] : skillMetadataRequest.parse(raw['metadata']),
      markdown: raw['markdown'],
      content: raw['content'],
      name: raw['name'],
      description: raw['description'],
      category: raw['category'],
      organizationId: raw['organizationId'],
    };
  },
  ['organizationId'],
);
