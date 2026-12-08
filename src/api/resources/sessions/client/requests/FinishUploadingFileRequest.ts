export interface FinishUploadingFileRequest {
  /** The file, as its upload returned it. */
  attachmentId: string;
  /** The organization. */
  organizationId: string;
}
