import * as core from '../../core';
import { SessionEventKind, sessionEventKind } from './SessionEventKind';
import { SessionEventStatus, sessionEventStatus } from './SessionEventStatus';
import {
  SessionAttachment,
  sessionAttachment,
  sessionAttachmentRequest,
  sessionAttachmentResponse,
} from './SessionAttachment';

export interface SessionEvent {
  id: string;
  /** Position in the thread, counting up from 1. */
  seq: number;
  /** `user`: what a member wrote. `assistant`: what the agent said. `tool`: something the agent looked up or did, from start to result. `approval`: a change the agent proposed, waiting for or carrying a member’s decision. `notice`: what happened outside the conversation, such as an approved change being made or a run the session started finishing. `error`: a reply the agent could not finish. */
  kind: SessionEventKind;
  /** The message, the agent’s words, or for an `approval` what the change is. */
  text: string | null;
  /** For `tool` and `approval`: the action, such as `start_run`. */
  tool: string | null;
  /** For `tool` and `approval`: what the action was called with. */
  input: Record<string, unknown> | null;
  /** For `tool`: `running`, `done` or `failed`. For `approval`: `pending` until a member decides, then `approved` or `declined`; `failed` when the approved change could not be made. For `user` and `notice`: `queued` while it waits for the agent, which was answering when it was written; the agent reads it as soon as that answer ends, and the status is then null. */
  status: SessionEventStatus | null;
  /** For `tool` and `approval`: what the action did. */
  output: string | null;
  /** The run this entry started or is about. */
  runId: string | null;
  /** The member who wrote the message or decided the approval. */
  authorUserId: string | null;
  /** That member’s name, or their email address without one. */
  authorName: string | null;
  /** On a pending `approval` of an MCP command: the one member who may decide it, the member who ran the command. Null otherwise. */
  approverUserId: string | null;
  /** That member’s name, or their email address without one. */
  approverName: string | null;
  /** Files a member’s message carries, in the order attached. */
  attachments: SessionAttachment[];
  createdAt: string;
  updatedAt: string;
}

export namespace SessionEvent {
  export type Kind = SessionEventKind;
  export const Kind = SessionEventKind;
  export type Status = SessionEventStatus;
  export const Status = SessionEventStatus;
}

/**
 * Cast schema for the SessionEvent model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sessionEvent = core.cast.identity<SessionEvent>();

/**
 * Cast schema for mapping API responses to the SessionEvent application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sessionEventResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'id',
      'seq',
      'kind',
      'text',
      'tool',
      'input',
      'status',
      'output',
      'runId',
      'authorUserId',
      'authorName',
      'approverUserId',
      'approverName',
      'attachments',
      'createdAt',
      'updatedAt',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      id: raw['id'],
      seq: raw['seq'],
      kind: raw['kind'],
      text: raw['text'],
      tool: raw['tool'],
      input: raw['input'],
      status: raw['status'],
      output: raw['output'],
      runId: raw['runId'],
      authorUserId: raw['authorUserId'],
      authorName: raw['authorName'],
      approverUserId: raw['approverUserId'],
      approverName: raw['approverName'],
      attachments: Array.isArray(raw['attachments'])
        ? (raw['attachments'] as any[]).map((v: any) =>
            v == null ? v : sessionAttachmentResponse.parse(v),
          )
        : (raw['attachments'] as any),
      createdAt: raw['createdAt'],
      updatedAt: raw['updatedAt'],
    };
  },
  [
    'id',
    'seq',
    'kind',
    'text',
    'tool',
    'input',
    'status',
    'output',
    'runId',
    'authorUserId',
    'authorName',
    'approverUserId',
    'approverName',
    'attachments',
    'createdAt',
    'updatedAt',
  ],
);

/**
 * Cast schema for mapping the SessionEvent application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sessionEventRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      id: raw['id'],
      seq: raw['seq'],
      kind: raw['kind'],
      text: raw['text'],
      tool: raw['tool'],
      input: raw['input'],
      status: raw['status'],
      output: raw['output'],
      runId: raw['runId'],
      authorUserId: raw['authorUserId'],
      authorName: raw['authorName'],
      approverUserId: raw['approverUserId'],
      approverName: raw['approverName'],
      attachments: Array.isArray(raw['attachments'])
        ? (raw['attachments'] as any[]).map((v: any) =>
            v == null ? v : sessionAttachmentRequest.parse(v),
          )
        : (raw['attachments'] as any),
      createdAt: raw['createdAt'],
      updatedAt: raw['updatedAt'],
    };
  },
  [
    'id',
    'seq',
    'kind',
    'text',
    'tool',
    'input',
    'status',
    'output',
    'runId',
    'authorUserId',
    'authorName',
    'approverUserId',
    'approverName',
    'attachments',
    'createdAt',
    'updatedAt',
  ],
);
