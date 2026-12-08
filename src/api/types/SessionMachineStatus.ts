import * as core from '../../core';
import { SessionMachineStatusState, sessionMachineStatusState } from './SessionMachineStatusState';

export interface SessionMachineStatus {
  /** Repositories, each `owner/repo`, whose environment the machine has. */
  repositories: string[];
  /** `asleep`: none is running; the next command brings one up. `waking` or `starting`: one is coming up. `ready`: commands run at once. */
  state: SessionMachineStatusState;
}

export namespace SessionMachineStatus {
  export type State = SessionMachineStatusState;
  export const State = SessionMachineStatusState;
}

/**
 * Cast schema for the SessionMachineStatus model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionMachineStatus = core.cast.identity<SessionMachineStatus>();

/**
 * Cast schema for mapping API responses to the SessionMachineStatus application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionMachineStatusResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['repositories', 'state']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, repositories: raw['repositories'], state: raw['state'] };
  },
  ['repositories', 'state'],
);

/**
 * Cast schema for mapping the SessionMachineStatus application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionMachineStatusRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { repositories: raw['repositories'], state: raw['state'] };
  },
  ['repositories', 'state'],
);
