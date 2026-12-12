import React from 'react';

import type { TemplateUIOptions, WebPageData } from '@verdaccio/types';

export type InitialState = {
  options: Pick<TemplateUIOptions, 'basename' | 'title' | 'primaryColor' | 'darkMode' | 'language'>;
  data: WebPageData;
};

export function InitialPage({ options, data }: InitialState) {
  const base = options.basename || '/';
  return (
    <main
      lang={options.language}
      style={{
        fontFamily: 'system-ui, sans-serif',
        minHeight: '100vh',
        overflowWrap: 'anywhere',
        color: options.darkMode ? '#eee' : '#212121',
        backgroundColor: options.darkMode ? '#121212' : '#fafafa',
      }}
    >
      <header style={{ backgroundColor: options.primaryColor, padding: '1rem 5%' }}>
        <a href={base} style={{ color: 'white', fontSize: '1.25rem' }}>
          {options.title}
        </a>
      </header>
      <section style={{ maxWidth: 1200, margin: 'auto', padding: '1rem' }}>
        {data.kind === 'home' ? (
          data.packages.map((pkg) => (
            <article key={pkg.name} style={{ padding: '1rem', borderBottom: '1px solid #9995' }}>
              <a
                href={
                  base + '-/web/detail/' + pkg.name.split('/').map(encodeURIComponent).join('/')
                }
                style={{ color: 'inherit', fontWeight: 'bold' }}
              >
                {pkg.name}
              </a>{' '}
              {pkg.version}
              <p>{pkg.description}</p>
            </article>
          ))
        ) : (
          <article>
            <h1>{data.name}</h1>
            <strong>{data.sidebar.latest?.version}</strong>
            <p>{data.sidebar.latest?.description}</p>
            <pre style={{ whiteSpace: 'pre-wrap' }}>{data.readme}</pre>
          </article>
        )}
      </section>
    </main>
  );
}
