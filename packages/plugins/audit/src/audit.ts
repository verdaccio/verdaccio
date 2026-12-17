import express, { type Express, type Request, type Response } from 'express';
import createHttpsProxyAgent from 'https-proxy-agent';
import fetch from 'node-fetch';
import https from 'node:https';

import type { Auth } from '@verdaccio/auth';
import { pluginUtils } from '@verdaccio/core';
import type { Logger } from '@verdaccio/types';

import type { ConfigAudit } from './types';

// FUTURE: we should be able to overwrite this
export const REGISTRY_DOMAIN = 'https://registry.npmjs.org';

// Enumerated, not matched by prefix: the client's credentials and arbitrary npm-* headers stay here.
const FORWARDED_HEADERS = new Set([
  'accept',
  'accept-language',
  'user-agent',
  'npm-command',
  'npm-in-ci',
  'npm-scope',
  'npm-session',
]);

export default class ProxyAudit
  extends pluginUtils.Plugin<ConfigAudit>
  implements pluginUtils.ExpressMiddleware<ConfigAudit, {}, Auth>
{
  public enabled: boolean;
  public logger: Logger;
  public strict_ssl: boolean;
  public timeout: number;

  public constructor(config: ConfigAudit, options: pluginUtils.PluginOptions) {
    super(config, options);
    this.enabled = config.enabled || false;
    this.strict_ssl = config.strict_ssl !== undefined ? config.strict_ssl : true;
    this.timeout = config.timeout ?? 1000 * 60 * 1;
    this.logger = options.logger;
  }

  public register_middlewares(app: Express, auth: Auth): void {
    const fetchAudit = async (
      req: Request,
      res: Response & { report_error?: Function }
    ): Promise<void> => {
      const headers: Record<string, string | string[] | undefined> = {};
      for (const [key, value] of Object.entries(req.headers)) {
        if (FORWARDED_HEADERS.has(key)) {
          headers[key] = value;
        }
      }
      headers['host'] = 'registry.npmjs.org';
      headers['content-type'] = 'application/json';
      headers['content-encoding'] = 'gzip,deflate,br';

      let requestOptions: any = {
        agent: new https.Agent({ rejectUnauthorized: this.strict_ssl }),
        body: JSON.stringify(req.body),
        headers,
        method: req.method,
      };

      if (auth?.config?.https_proxy) {
        // we should check whether this works fine after this migration
        // please notify if anyone is having issues
        const agent = createHttpsProxyAgent(auth?.config?.https_proxy);
        requestOptions = Object.assign({}, requestOptions, {
          agent,
        });
      }

      try {
        const auditEndpoint = `${REGISTRY_DOMAIN}${req.baseUrl}${req.route.path}`;
        this.logger.debug('fetching audit from ' + auditEndpoint);

        const controller = new AbortController();

        setTimeout(
          () => controller.abort(`Fetch ${auditEndpoint} timeout ${this.timeout}ms`),
          this.timeout
        );

        const response = await fetch(auditEndpoint, {
          ...requestOptions,
          signal: controller.signal,
        });

        if (response.ok) {
          res.status(response.status).send(await response.json());
        } else {
          this.logger.warn('could not fetch audit: ' + JSON.stringify(await response.json()));
          res.status(response.status).end();
        }
      } catch (error) {
        this.logger.warn('could not fetch audit: ' + error);
        res.status(500).end();
      }
    };

    const handleAudit = async (req: Request, res: Response): Promise<void> => {
      if (this.enabled) {
        await fetchAudit(req, res);
      } else {
        res.status(500).end();
      }
    };

    const router = express.Router();

    router.post('/audits', express.json({ limit: '10mb' }), handleAudit);
    router.post('/audits/quick', express.json({ limit: '10mb' }), handleAudit);

    router.post('/advisories/bulk', express.json({ limit: '10mb' }), handleAudit);

    app.use('/-/npm/v1/security', router);
  }
}
