import { JSDOM } from 'jsdom';
import supertest from 'supertest';
import { expect, test } from 'vitest';

import { publishVersion } from '@verdaccio/test-helper';

import { initializeServer } from './helper';

test('the bundled theme renders only publicly accessible packages', async () => {
  const app = await initializeServer('ssr.yaml');
  await publishVersion(app, '@private/hidden', '1.0.0', { readme: 'Private contents' }).expect(201);
  await publishVersion(app, '@scope/example', '1.2.3', { readme: 'Public contents' }).expect(201);
  const request = supertest(app);
  const home = await request.get('/').expect(200);
  expect(home.text).not.toContain('hidden');
  const { document } = new JSDOM(home.text).window;
  const link = document.querySelector('#root article a');
  expect(link?.textContent).toBe('@scope/example');
  const detail = await request.get(link!.getAttribute('href')! + '/v/latest').expect(200);
  const page = new JSDOM(detail.text).window.document;
  expect(page.querySelector('#root h1')?.textContent).toBe('@scope/example');
  expect(page.querySelector('#root pre')?.textContent).toBe('Public contents');
  const privatePage = await request.get('/-/web/detail/@private/hidden').expect(200);
  expect(privatePage.text).toContain('<div id="root"></div>');
  expect(privatePage.text).not.toContain('Private contents');
  expect(privatePage.text).not.toContain('verdaccio-state');
  await request.get('/-/static/entry-server.mjs').expect(404);
});
