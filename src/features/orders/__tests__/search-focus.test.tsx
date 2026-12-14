import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { OrdersPage } from '../OrdersPage';
import { renderWithProviders } from '../../../test/renderWithProviders';

/**
 * WASL-101. The search box drops focus after the first keystroke, so the
 * operator has to click back into it for every letter.
 *
 * Un-skip this suite once the fix is in. It has to pass exactly as written -
 * the assertions are the acceptance criteria, not a suggestion.
 */
describe.skip('orders search', () => {
  it('keeps focus in the search field while typing', async () => {
    const user = userEvent.setup();
    renderWithProviders(<OrdersPage />);

    const input = await screen.findByRole('searchbox');
    await user.click(input);
    await user.keyboard('WSL-1041');

    expect(document.activeElement).toBe(input);
    expect(input).toHaveValue('WSL-1041');
  });
});
