import type * as core from '../../../../../core';

export interface UploadImageForMessageRequest {
  /** The organization. */
  organizationId: string;
  file: core.file.Uploadable;
}
