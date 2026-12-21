export interface StopFactorySessionDto {
  /** The session. */
  id: string;
  /** The answer to stop, the session’s `turnId` as you last read it. When that answer has ended and a newer one is running, nothing is stopped and the request is refused with `409`. Absent stops whatever is running. */
  turnId?: string;
}
