import { Supplier } from './utils/supplier';
import { AtlanticError } from './errors/throwable-error';

/**
 * A pluggable request-auth override (FSDK-429), matching Fern's own `core.AuthProvider` shape
 * exactly. Implement this to compute auth headers per-request — e.g. refreshing a short-lived
 * token — instead of the SDK's default credential resolution.
 */
export interface AuthRequest {
  headers: Record<string, string>;
}

export interface AuthProvider {
  getAuthRequest(arg?: { endpointMetadata?: Record<string, unknown> }): Promise<AuthRequest>;
}

export function isAuthProvider(value: unknown): value is AuthProvider {
  return (
    typeof value === 'object' &&
    value !== null &&
    'getAuthRequest' in value &&
    typeof (value as { getAuthRequest?: unknown }).getAuthRequest === 'function'
  );
}

/**
 * A credential an operation cannot be called without. As in Fern's own providers, a request that
 * would go out unauthenticated fails here with a message naming the option instead of reaching the
 * server and coming back as a 401.
 */
export function requireCredential<T>(value: T | null | undefined, message: string): T {
  if (value === undefined || value === null) {
    throw new AtlanticError({ message });
  }
  return value;
}

/** Disables auth entirely — every request goes out with no auth header at all. */
export class NoOpAuthProvider implements AuthProvider {
  public getAuthRequest(): Promise<AuthRequest> {
    return Promise.resolve({ headers: {} });
  }
}

/** Sends the default apiKey credential in `headerName`, read lazily on each `getAuthRequest()`. */
export class HeaderAuthProvider implements AuthProvider {
  constructor(
    private readonly credential: () => Promise<string | undefined> | string | undefined,
    private readonly headerName: string,
    private readonly prefix?: string,
  ) {}

  public async getAuthRequest(): Promise<AuthRequest> {
    const apiKey = await this.credential();
    return {
      headers:
        apiKey === undefined
          ? {}
          : { [this.headerName]: this.prefix === undefined ? apiKey : `${this.prefix} ${apiKey}` },
    };
  }
}

/**
 * Resolves the provider an apiKey-authenticated request authenticates through — the same order as
 * `resolveBearerAuthProvider`, adapted to apiKey's own plain-object override shape
 * (`{ apiKey?: Supplier<string> | undefined }`, matching Fern's own `HeaderAuthProvider.AuthOptions`: required
 * unless an environment variable can supply the key) and its own header name (not a fixed
 * `Authorization` slot with a scheme prefix).
 */
export function resolveApiKeyAuthProvider(
  config:
    | {
        auth?:
          | false
          | AuthProvider['getAuthRequest']
          | AuthProvider
          | { apiKey?: Supplier<string> | undefined };
        authProvider?: AuthProvider;
      }
    | undefined,
  defaultApiKey: () => Promise<string | undefined> | string | undefined,
  headerName: string,
  prefix?: string,
): AuthProvider {
  const auth = config?.auth;
  if (auth === false) {
    return new NoOpAuthProvider();
  }
  if (typeof auth === 'function') {
    return { getAuthRequest: () => auth() };
  }
  if (isAuthProvider(auth)) {
    return auth;
  }
  if (auth?.apiKey !== undefined) {
    const overrideApiKey = auth.apiKey;
    return new HeaderAuthProvider(() => Supplier.get(overrideApiKey), headerName, prefix);
  }
  if (isAuthProvider(config?.authProvider)) {
    return config.authProvider;
  }
  return new HeaderAuthProvider(defaultApiKey, headerName, prefix);
}

/** The header(s) `resolveApiKeyAuthProvider`'s provider produces for one request. */
export async function resolveApiKeyAuthHeaders(
  config: Parameters<typeof resolveApiKeyAuthProvider>[0],
  defaultApiKey: () => Promise<string | undefined> | string | undefined,
  headerName: string,
  prefix?: string,
): Promise<Record<string, string>> {
  return (
    await resolveApiKeyAuthProvider(config, defaultApiKey, headerName, prefix).getAuthRequest()
  ).headers;
}
