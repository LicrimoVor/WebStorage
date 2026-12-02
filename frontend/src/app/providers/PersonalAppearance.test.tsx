import {screen, waitFor} from '@testing-library/react';
import {expect, it, vi} from 'vitest';
import {renderWithProviders} from '@/shared/lib/testing/renderWithProviders';
import {typographyCss} from '@/entities/Auth/appearance';
import {PersonalAppearance} from './PersonalAppearance';

vi.mock('@/shared/api', () => ({apiRequest: vi.fn(async () => ({light: null, dark: null, font_size: 18, font_weight: 600}))}));

it('applies account typography and removes it on sign out', async () => {
  const {unmount} = renderWithProviders(<><PersonalAppearance username="tester" /><p>Text</p></>);
  await screen.findByText('Text');
  await waitFor(() => expect(document.head.textContent).toContain('--g-text-body-font-weight: 600'));
  expect(document.head.textContent).toContain('font-size: 18px');
  unmount();
  expect(document.head.textContent).not.toContain('--g-text-body-font-weight: 600');
});

it('rejects invalid typography before interpolating CSS', () => {
  expect(typographyCss({light: null, dark: null, font_size: 100})).toBe('');
  expect(typographyCss({light: null, dark: null, font_weight: 999})).toBe('');
});
