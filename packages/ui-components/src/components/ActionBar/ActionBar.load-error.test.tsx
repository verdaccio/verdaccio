import React from 'react';
import { afterEach, expect, test, vi } from 'vitest';

import {
  cleanup,
  fireEvent,
  renderWithRouteDetail,
  screen,
  within,
} from '../../test/test-react-testing-library';
import ErrorBoundary from '../ErrorBoundary';
import ActionBar from './ActionBar';

afterEach(() => {
  cleanup();
  vi.doUnmock('../RawViewer');
  vi.restoreAllMocks();
});

test('a failed viewer import can be dismissed without losing the package page', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.doMock('../RawViewer', () => {
    throw new Error('Failed to load the viewer chunk');
  });

  renderWithRouteDetail(
    <ErrorBoundary>
      <ActionBar packageMeta={{ latest: { name: 'example', version: '1.0.0' } }} showRaw />
    </ErrorBoundary>
  );
  const trigger = screen.getByTestId('raw-btn');
  fireEvent.click(trigger);
  const alert = await screen.findByRole('alert');
  expect(alert).toHaveTextContent('action-bar-action.raw-error');
  expect(trigger).toBeInTheDocument();
  fireEvent.click(within(alert).getByRole('button', { name: 'button.close' }));
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(trigger).toBeEnabled();
});
