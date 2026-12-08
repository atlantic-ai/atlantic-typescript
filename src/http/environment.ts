export const AtlanticEnvironment = {
  Default: 'https://api.getatlantic.ai',
} as const;

export type AtlanticEnvironment = (typeof AtlanticEnvironment)[keyof typeof AtlanticEnvironment];
