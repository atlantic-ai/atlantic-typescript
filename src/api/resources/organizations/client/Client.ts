import * as core from '../../../../core';
import type * as Atlantic from '../../..';
import { BaseService } from '../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../http/types';
import { RequestBuilder } from '../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../http/serialization/base-serializer';
import { AtlanticError } from '../../../../http/errors/throwable-error';
import { requireCredential, resolveApiKeyAuthHeaders } from '../../../../http/auth';
import { HttpResponsePromise, WithRawResponse } from '../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../http/utils/supplier';
import { AtlanticEnvironment } from '../../../../http/environment';
import { Organization, organizationResponse } from '../../../types/Organization';
import { Error_ } from '../../../types/Error_';

export declare namespace OrganizationsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Organizations operations.
 * Provides methods to interact with Organizations-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class OrganizationsClient extends BaseService {
  protected listOrganizationsConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for listOrganizations.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListOrganizationsConfig(config: Partial<BaseClientOptions>): this {
    this.listOrganizationsConfig = config;
    return this;
  }

  /**
   * The organizations the key can act in, oldest membership first. Send an organization’s `id` as `organizationId` on the other routes.
   * @param {OrganizationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.Organization[]>} - The organizations.
   *
   * @throws {@link Atlantic.UnauthorizedError}
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.organizations.listOrganizations()
   */
  listOrganizations(
    requestOptions?: OrganizationsClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Organization[]> {
    return HttpResponsePromise.fromPromise(this.__listOrganizations(requestOptions));
  }
  private async __listOrganizations(
    requestOptions?: OrganizationsClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Organization[]>> {
    const resolvedConfig = this.getResolvedConfig(this.listOrganizationsConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/organizations')
      .setRequestSchema(core.cast.identity<unknown>())
      .addAuthHeaders(
        await resolveApiKeyAuthHeaders(
          resolvedConfig,
          async () =>
            requireCredential(
              (await Supplier.get(resolvedConfig?.apiKey)) ?? process.env?.['ATLANTIC_API_KEY'],
              "Please provide 'apiKey' when initializing the client, or set the 'ATLANTIC_API_KEY' environment variable",
            ),
          'Authorization',
          'ApiKey',
        ),
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.cast.list(organizationResponse),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 429])
      .build();
    return this.client.callWithRawResponse<Atlantic.Organization[]>(_request);
  }
}
