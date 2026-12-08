import * as core from '../../core';

export const RunDetailPreviewStatus = {
  Booting: 'booting',
  Ready: 'ready',
  Failed: 'failed',
  Skipped: 'skipped',
  TornDown: 'torn_down',
  Expired: 'expired',
  Stopped: 'stopped',
  Reclaimed: 'reclaimed',
} as const;

export type RunDetailPreviewStatus =
  (typeof RunDetailPreviewStatus)[keyof typeof RunDetailPreviewStatus];

export const runDetailPreviewStatus = core.cast.identity<RunDetailPreviewStatus>();
