import type { TemplateUIOptions } from '../configuration';
import type { Version, WebManifest } from '../manifest';

export type WebPageData =
  | { kind: 'home'; packages: Version[]; partial: boolean }
  | { kind: 'detail'; name: string; version?: string; sidebar: WebManifest; readme: string };

export interface ThemeRenderContext {
  options: TemplateUIOptions;
  data: WebPageData;
  signal: AbortSignal;
}

export interface ThemeRenderResult {
  html: string;
  styles?: string;
  state?: unknown;
}

export type ThemeRenderer = (
  context: ThemeRenderContext
) => Promise<ThemeRenderResult> | ThemeRenderResult;
