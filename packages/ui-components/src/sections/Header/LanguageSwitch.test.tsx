import { fireEvent, render, screen } from '@testing-library/react';
import i18n from 'i18next';
import React from 'react';
import { initReactI18next } from 'react-i18next';
import { afterEach, describe, expect, test } from 'vitest';

import { ThemeProvider } from '../../Theme';
import { AppConfigurationProvider } from '../../providers';
import { TranslatorProvider } from '../../providers/TranslatorProvider';
import { formatDate, formatDateDistance } from '../../utils/dates';
import LanguageSwitch from './LanguageSwitch';

// LanguageSwitch lists the languages registered on the global i18next instance
i18n.use(initReactI18next).init({
  lng: 'en-US',
  fallbackLng: 'en-US',
  load: 'currentOnly',
  resources: {
    'en-US': {
      translation: {
        'lng.english': 'English',
        'lng.spanish': 'Spanish',
        'language.progress': '{{progress}}% translated',
      },
    },
    'es-ES': { translation: { 'lng.english': 'Inglés' } },
  },
  debug: false,
  interpolation: { escapeValue: false },
});

const EnglishIcon = () => <span data-testid="icon-en" />;
const SpanishIcon = () => <span data-testid="icon-es" />;

const listLanguages = [
  { lng: 'en-US', menuKey: 'lng.english', icon: EnglishIcon },
  { lng: 'es-ES', menuKey: 'lng.spanish', icon: SpanishIcon },
];

const renderSwitch = () =>
  render(
    <AppConfigurationProvider>
      <ThemeProvider>
        <TranslatorProvider i18n={i18n} listLanguages={listLanguages}>
          <LanguageSwitch />
        </TranslatorProvider>
      </ThemeProvider>
    </AppConfigurationProvider>
  );

describe('<LanguageSwitch />', () => {
  afterEach(() => {
    window.localStorage.removeItem('language');
  });

  test('should render one card per registered language', () => {
    renderSwitch();
    expect(screen.getByText('English')).toBeInTheDocument();
    expect(screen.getByText('Spanish')).toBeInTheDocument();
    expect(screen.getByTestId('icon-en')).toBeInTheDocument();
    expect(screen.getByTestId('icon-es')).toBeInTheDocument();
  });

  test('should show how much of each language is translated', () => {
    renderSwitch();
    expect(screen.getByText('100% translated')).toBeInTheDocument();
    expect(screen.getByText('33% translated')).toBeInTheDocument();
  });

  test('should switch and persist the language when clicking another card', async () => {
    renderSwitch();

    const twoDaysAgo = Date.now() - 2 * 86400000;
    expect(formatDateDistance(twoDaysAgo)).toBe('2 days ago');
    fireEvent.click(screen.getByText('Spanish'));
    expect(await screen.findByText('Inglés')).toBeInTheDocument();
    expect(formatDateDistance(twoDaysAgo)).toBe('hace 2 días');
    expect(formatDate('2018-07-21T22:11:12Z')).toBe('21/07/2018 22:11:12');

    expect(JSON.parse(window.localStorage.getItem('language') as string)).toBe('es-ES');
  });
});
