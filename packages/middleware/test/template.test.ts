import { describe, expect, test } from 'vitest';

import template from '../src/middlewares/web/utils/template';

const manifest = require('./partials/manifest/manifest.json');

// manifest expected to have leading slash
// see packages\middleware\test\partials\manifest\manifest.json
const exampleManifest = {
  css: ['main.css'],
  js: ['runtime.js', 'main.js'],
  ico: 'favicon.ico',
};

describe('template', () => {
  test('custom render', () => {
    expect(
      template(
        { options: { base: 'http://domain.com/', basename: '/' }, manifest: exampleManifest },
        manifest
      )
    ).toMatchSnapshot();
  });

  test('custom title', () => {
    expect(
      template(
        {
          options: { base: 'http://domain.com/', basename: '/', title: 'foo title' },
          manifest: exampleManifest,
        },
        manifest
      )
    ).toMatchSnapshot();
  });

  test('meta scripts', () => {
    expect(
      template(
        {
          options: { base: 'http://domain.com/', basename: '/' },
          metaScripts: [`<style>.someclass{font-size:10px;}</style>`],
          manifest: exampleManifest,
        },
        manifest
      )
    ).toMatchSnapshot();
  });

  test('custom body after', () => {
    expect(
      template(
        {
          options: { base: 'http://domain.com/', basename: '/' },
          scriptsBodyAfter: [`<script src="foo"/>`],
          manifest: exampleManifest,
        },
        manifest
      )
    ).toMatchSnapshot();
  });

  test('custom body before', () => {
    expect(
      template(
        {
          options: { base: 'http://domain.com/', basename: '/' },
          scriptsBodyBefore: [`<script src="fooBefore"/>`, `<script src="barBefore"/>`],
          manifest: exampleManifest,
        },
        manifest
      )
    ).toMatchSnapshot();
  });
});
