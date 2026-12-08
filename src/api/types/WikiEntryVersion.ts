import * as core from '../../core';
import { WikiEntryVersionStatus, wikiEntryVersionStatus } from './WikiEntryVersionStatus';
import { WikiEntryVersionRelation, wikiEntryVersionRelation } from './WikiEntryVersionRelation';
import { WikiActor, wikiActor, wikiActorRequest, wikiActorResponse } from './WikiActor';

export interface WikiEntryVersion {
  id: string;
  status: WikiEntryVersionStatus;
  /** How this version relates to the one before it. */
  relation: WikiEntryVersionRelation;
  actor: WikiActor;
  createdAt: string;
}

export namespace WikiEntryVersion {
  export type Status = WikiEntryVersionStatus;
  export const Status = WikiEntryVersionStatus;
  export type Relation = WikiEntryVersionRelation;
  export const Relation = WikiEntryVersionRelation;
}

/**
 * Cast schema for the WikiEntryVersion model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const wikiEntryVersion = core.cast.identity<WikiEntryVersion>();

/**
 * Cast schema for mapping API responses to the WikiEntryVersion application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const wikiEntryVersionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['id', 'status', 'relation', 'actor', 'createdAt']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      id: raw['id'],
      status: raw['status'],
      relation: raw['relation'],
      actor: raw['actor'] == null ? raw['actor'] : wikiActorResponse.parse(raw['actor']),
      createdAt: raw['createdAt'],
    };
  },
  ['id', 'status', 'relation', 'actor', 'createdAt'],
);

/**
 * Cast schema for mapping the WikiEntryVersion application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const wikiEntryVersionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      status: raw['status'],
      relation: raw['relation'],
      actor: raw['actor'] == null ? raw['actor'] : wikiActorRequest.parse(raw['actor']),
      createdAt: raw['createdAt'],
    };
  },
  ['id', 'status', 'relation', 'actor', 'createdAt'],
);
