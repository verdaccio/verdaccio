import buildDebug from 'debug';
import type { Method } from 'got';
import got from 'got';

import { logger } from '@verdaccio/logger';

const debug = buildDebug('verdaccio:hooks:request');

export type FetchOptions = {
  body: string;
  headers?: {};
  method?: string;
};

export function verifyMethod(value: any): Method {
  const valid: Method[] = ['GET', 'POST', 'PUT'];

  if (typeof value === 'string') {
    const upper = value.toUpperCase() as Method;

    if (valid.includes(upper)) {
      return upper;
    } else {
      logger.warn(
        { method: value },
        'The notification method @{method} is not valid, using default POST method'
      );
    }
  }

  return 'POST';
}

const baseHeaders = { 'Content-Type': 'application/json' };
export async function notifyRequest(url: string, options: FetchOptions): Promise<boolean> {
  try {
    const method: Method = verifyMethod(options.method);
    debug('uri %o', url);
    debug('headers %o', options.headers);
    debug('method %o', method);

    let userHeaders: Record<string, any> = {};

    if (options.headers) {
      if (typeof options.headers === 'string') {
        userHeaders = JSON.parse(options.headers);
      } else if (typeof options.headers === 'object') {
        userHeaders = options.headers;
      }
    }

    const headers = { ...baseHeaders, ...userHeaders };
    const requestOptions: any = {
      method,
      headers,
    };

    let finalUrl = url;
    if (method === 'GET') {
      debug('using GET with query params');
      const urlObj = new URL(url);
      const params = new URLSearchParams(options.body);
      params.set('body', options.body);
      // keep the query of the endpoint (e.g. an auth token), the content wins on a clash
      for (const name of new Set(params.keys())) {
        urlObj.searchParams.delete(name);
      }
      for (const [name, value] of params) {
        urlObj.searchParams.append(name, value);
      }
      finalUrl = urlObj.toString();
      debug('final url with search params %o', finalUrl);
    } else if (options.body !== undefined) {
      requestOptions.body = options.body;
    } else {
      throw new Error('Notification body is undefined');
    }

    // only the status matters: the body may not be JSON (e.g. Slack replies with a plain "ok")
    const response = await got(finalUrl, {
      ...requestOptions,
      throwHttpErrors: false,
    });
    debug('response.status %o', response.statusCode);

    if (!response.ok) {
      throw new Error(`notification service responded with status code ${response.statusCode}`);
    }

    logger.info(
      { content: options.body },
      'The notification @{content} has been successfully dispatched'
    );
    return true;
  } catch (err: any) {
    debug('request error %o:', err?.message);
    logger.error(
      { errorMessage: err?.message },
      'notify service has thrown an error: @{errorMessage}'
    );
    return false;
  }
}
