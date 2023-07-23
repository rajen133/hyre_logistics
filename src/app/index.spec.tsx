import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import App from './';

/**
 * @jest-environment jsdom
 */

describe('<App />', () => {
  describe('when page is fully loaded', () => {
    const script = document.createElement('script');
    document.body.appendChild(script);
    render(<App />);

    test('It should display hello world text', async () => {
      await waitFor(() => {
        expect(screen.getByText('Hello World !!')).toBeInTheDocument();
      });
    });
  });
});
