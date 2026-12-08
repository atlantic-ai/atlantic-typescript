export interface GetDownloadLinkForFileRequest {
  /** The session. */
  id: string;
  /** The file, from a message’s `attachments`. */
  attachmentId: string;
}
