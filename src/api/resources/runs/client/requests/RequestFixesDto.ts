export interface RequestFixesDto {
  /** The run id. */
  id: string;
  /** What to change, in the requester’s own words. Empty means the findings already disclosed on the pull request. */
  guidance?: string;
}
