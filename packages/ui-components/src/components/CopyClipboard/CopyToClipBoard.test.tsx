import React from 'react';
import { describe, expect, test, vi } from 'vitest';

import { act, fireEvent, render, screen } from '../../test/test-react-testing-library';
import CopyToClipBoard, { COPIED_FEEDBACK_MS } from './CopyToClipBoard';

Object.assign(navigator, {
  clipboard: { writeText: vi.fn().mockImplementation(() => Promise.resolve()) },
});

describe('CopyToClipBoard component', () => {
  test('should copy text to clipboard', async () => {
    const copyThis = 'copy this';
    render(
      <CopyToClipBoard dataTestId={'copy-component'} text={copyThis} title={`npm i verdaccio`} />
    );
    expect(screen.getByTestId('copy-component')).toBeInTheDocument();

    const copyComponent = await screen.findByTestId('copy-component');
    await act(async () => {
      fireEvent.click(copyComponent);
    });

    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(copyThis);
  });

  test('should fall back to execCommand when the clipboard API is unavailable', async () => {
    // plain-http deployments run outside a secure context: navigator.clipboard is undefined
    const clipboard = navigator.clipboard;
    // @ts-ignore - simulating a non-secure context
    delete (navigator as any).clipboard;
    // capture what would be copied: the hidden textarea is selected when
    // execCommand runs and removed right after
    let copiedValue: string | undefined;
    const execCommand = vi.fn().mockImplementation(() => {
      copiedValue = document.querySelector('textarea')?.value;
      return true;
    });
    Object.assign(document, { execCommand });

    render(<CopyToClipBoard dataTestId={'copy-component'} text={'copy this'} title={'title'} />);
    await act(async () => {
      fireEvent.click(await screen.findByTestId('copy-component'));
    });

    expect(execCommand).toHaveBeenCalledWith('copy');
    expect(copiedValue).toBe('copy this');
    Object.assign(navigator, { clipboard });
  });

  test('confirms the copy and resets after a moment', async () => {
    vi.useFakeTimers();
    render(<CopyToClipBoard dataTestId={'copy-component'} text={'copy this'} title={'npm i'} />);
    const button = screen.getByTestId('copy-component');
    expect(button).toHaveAttribute('aria-label', 'npm i');
    await act(async () => {
      fireEvent.click(button);
    });
    expect(button).toHaveAttribute('aria-label', 'copy-to-clipboard-done');
    act(() => {
      vi.advanceTimersByTime(COPIED_FEEDBACK_MS);
    });
    expect(button).toHaveAttribute('aria-label', 'npm i');
    vi.useRealTimers();
  });

  test('does not confirm a copy that failed', async () => {
    // the clipboard API refuses and the execCommand fallback copies nothing
    vi.mocked(navigator.clipboard.writeText).mockImplementationOnce(() =>
      Promise.reject(new Error('NotAllowedError'))
    );
    Object.assign(document, { execCommand: vi.fn().mockReturnValue(false) });
    render(<CopyToClipBoard dataTestId={'copy-component'} text={'copy this'} title={'npm i'} />);
    const button = screen.getByTestId('copy-component');
    await act(async () => {
      fireEvent.click(button);
    });
    expect(button).toHaveAttribute('aria-label', 'npm i');
  });
});
