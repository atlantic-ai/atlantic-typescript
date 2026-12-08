import * as core from '../../../../core';
import {
  DecideFactorySessionApprovalDtoDecision,
  decideFactorySessionApprovalDtoDecision,
} from './DecideFactorySessionApprovalDtoDecision';
import { DecideFactorySessionApprovalDto } from '../client/requests/DecideFactorySessionApprovalDto';

export type { DecideFactorySessionApprovalDto };

/**
 * Cast schema for the DecideFactorySessionApprovalDto model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const decideFactorySessionApprovalDto =
  core.cast.identity<DecideFactorySessionApprovalDto>();

/**
 * Cast schema for mapping API responses to the DecideFactorySessionApprovalDto application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const decideFactorySessionApprovalDtoResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['decision']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, decision: raw['decision'] };
  },
  ['decision'],
);

/**
 * Cast schema for mapping the DecideFactorySessionApprovalDto application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const decideFactorySessionApprovalDtoRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { decision: raw['decision'] };
  },
  ['decision'],
);
