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
import { HttpResponsePromise, WithRawResponse } from '../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../http/utils/supplier';
import { AtlanticEnvironment } from '../../../../http/environment';
import { Health, healthResponse } from '../../../types/Health';
import { Error_ } from '../../../types/Error_';

export declare namespace HealthClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Health operations.
 * Provides methods to interact with Health-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class HealthClient extends BaseService {
  protected checkThatApiIsUpConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for checkThatApiIsUp.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCheckThatApiIsUpConfig(config: Partial<BaseClientOptions>): this {
    this.checkThatApiIsUpConfig = config;
    return this;
  }

  /**
   *
   * @param {HealthClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Atlantic.Health>} - The API is up.
   *
   * @throws {@link Atlantic.TooManyRequestsError}
   * @throws {@link errors.AtlanticError}
   * @throws {@link errors.AtlanticTimeoutError}
   *
   * @example
   *     await client.health.checkThatApiIsUp()
   */
  checkThatApiIsUp(
    requestOptions?: HealthClient.RequestOptions,
  ): HttpResponsePromise<Atlantic.Health> {
    return HttpResponsePromise.fromPromise(this.__checkThatApiIsUp(requestOptions));
  }
  private async __checkThatApiIsUp(
    requestOptions?: HealthClient.RequestOptions,
  ): Promise<WithRawResponse<Atlantic.Health>> {
    const resolvedConfig = this.getResolvedConfig(this.checkThatApiIsUpConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/health')
      .setRequestSchema(core.cast.identity<unknown>())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: healthResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([429])
      .build();
    return this.client.callWithRawResponse<Atlantic.Health>(_request);
  }
}
