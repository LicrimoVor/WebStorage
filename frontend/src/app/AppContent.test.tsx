import {fireEvent, screen} from '@testing-library/react';
import {Link} from 'react-router-dom';
import {expect, it} from 'vitest';
import {renderWithProviders} from '@/shared/lib/testing/renderWithProviders';
import {AppContent} from './AppContent';

it('resets the content scroll on page navigation and preserves it when filters change', () => {
  renderWithProviders(<AppContent>
    <Link to="/warehouse?search=test">Filter</Link>
    <Link to="/operations">Operations</Link>
  </AppContent>);
  const content = screen.getByText('Filter').closest('[data-app-scroll]')!;
  content.scrollTop = 400;
  fireEvent.click(screen.getByText('Filter'));
  expect(content.scrollTop).toBe(400);
  fireEvent.click(screen.getByText('Operations'));
  expect(content.scrollTop).toBe(0);
});
