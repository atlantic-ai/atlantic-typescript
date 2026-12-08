import * as core from '../../../../core';
import {
  StartFactorySessionDtoCapability,
  startFactorySessionDtoCapability,
} from './StartFactorySessionDtoCapability';
import {
  StartFactorySessionDtoAutonomy,
  startFactorySessionDtoAutonomy,
} from './StartFactorySessionDtoAutonomy';

export interface StartFactorySessionDto {
  /** Repositories the session’s runs may change, each `owner/repo`. Absent or empty uses the organization’s own selection. */
  targetRepos?: string[];
  /** Capability tier for the runs the session starts, or `auto`. Absent follows the organization’s preset. */
  capability?: StartFactorySessionDtoCapability;
  /** `ask` (default): every change the agent proposes waits for a member’s approval. `auto`: changes are made at once. */
  autonomy?: StartFactorySessionDtoAutonomy;
  /** Organization the session belongs to */
  organizationId: string;
  /** The first message. Its first line becomes the session title. */
  prompt: string;
  /** Files uploaded with `POST /sessions/attachments/uploads` that ride on this message. */
  attachmentIds?: string[];
}

export namespace StartFactorySessionDto {
  export type Capability = StartFactorySessionDtoCapability;
  export const Capability = StartFactorySessionDtoCapability;
  export type Autonomy = StartFactorySessionDtoAutonomy;
  export const Autonomy = StartFactorySessionDtoAutonomy;
}

/**
 * Cast schema for the StartFactorySessionDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const startFactorySessionDto = core.cast.identity<StartFactorySessionDto>();

/**
 * Cast schema for mapping API responses to the StartFactorySessionDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const startFactorySessionDtoResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'targetRepos',
      'capability',
      'autonomy',
      'organizationId',
      'prompt',
      'attachmentIds',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      targetRepos: raw['targetRepos'],
      capability: raw['capability'],
      autonomy: raw['autonomy'],
      organizationId: raw['organizationId'],
      prompt: raw['prompt'],
      attachmentIds: raw['attachmentIds'],
    };
  },
  ['organizationId', 'prompt'],
);

/**
 * Cast schema for mapping the StartFactorySessionDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const startFactorySessionDtoRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      targetRepos: raw['targetRepos'],
      capability: raw['capability'],
      autonomy: raw['autonomy'],
      organizationId: raw['organizationId'],
      prompt: raw['prompt'],
      attachmentIds: raw['attachmentIds'],
    };
  },
  ['organizationId', 'prompt'],
);
