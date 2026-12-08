import * as core from '../../core';

export const SessionEventKind = {
  User: 'user',
  Assistant: 'assistant',
  Tool: 'tool',
  Approval: 'approval',
  Notice: 'notice',
  Error: 'error',
} as const;

export type SessionEventKind = (typeof SessionEventKind)[keyof typeof SessionEventKind];

export const sessionEventKind = core.cast.identity<SessionEventKind>();
