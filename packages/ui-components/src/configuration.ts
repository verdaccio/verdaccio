import type { TemplateUIOptions } from '@verdaccio/types';

import { stripTrailingSlash } from './store/utils';

const defaultValues: TemplateUIOptions = {
  primaryColor: '#ffffff',
  darkMode: false,
  pkgManagers: ['yarn', 'pnpm', 'npm', 'bun'],
  scope: '',
  base: '',
  login: true,
  flags: {},
  url_prefix: '',
  title: 'Verdaccio',
};

export function getConfiguration() {
  const uiConfiguration = window?.__VERDACCIO_BASENAME_UI_OPTIONS ?? defaultValues;
  return uiConfiguration;
}

export function getApiBasePath(): string {
  const { basename, base } = getConfiguration();
  return stripTrailingSlash(basename ?? base);
}

export function toBrowserUrl(link: string): string {
  const registryUrl = `${stripTrailingSlash(getConfiguration().base)}/`;
  return link.startsWith(registryUrl)
    ? `${getApiBasePath()}/${link.slice(registryUrl.length)}`
    : link;
}
