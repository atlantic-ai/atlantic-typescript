export interface SendFactorySessionMessageDto {
  /** The session. */
  id: string;
  /** The message. */
  body: string;
  /** Files uploaded with `POST /sessions/attachments/uploads` that ride on this message. */
  attachmentIds?: string[];
}
