import * as core from '../../core';

export const SessionMachineStatusState = {
  Asleep: 'asleep',
  Waking: 'waking',
  Starting: 'starting',
  Ready: 'ready',
} as const;

export type SessionMachineStatusState =
  (typeof SessionMachineStatusState)[keyof typeof SessionMachineStatusState];

export const sessionMachineStatusState = core.cast.identity<SessionMachineStatusState>();
