import * as core from '../../core';

export const RunPreviewStatus = {
  Booting: 'booting',
  Ready: 'ready',
  Failed: 'failed',
  Skipped: 'skipped',
  TornDown: 'torn_down',
  Expired: 'expired',
  Stopped: 'stopped',
  Reclaimed: 'reclaimed',
} as const;

export type RunPreviewStatus = (typeof RunPreviewStatus)[keyof typeof RunPreviewStatus];

export const runPreviewStatus = core.cast.identity<RunPreviewStatus>();
