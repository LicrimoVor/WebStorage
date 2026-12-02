import {fireEvent, screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {expect, it, vi} from 'vitest';
import {apiRequest} from '@/shared/api';
import {renderWithProviders} from '@/shared/lib/testing/renderWithProviders';
import {AppearanceSettings} from './AppearanceSettings';

vi.mock('@/shared/api', () => ({getErrorMessage: () => 'Ошибка', apiRequest: vi.fn(async (_path, options) => options?.method === 'PUT' ? JSON.parse(options.body) : {light: null, dark: null})}));

it('saves the palette to the current account and restores defaults', async () => {
  renderWithProviders(<AppearanceSettings username="tester" />);
  const color = await screen.findByLabelText('Светлая: Основной цвет');
  fireEvent.change(color, {target: {value: '#123456'}});
  await userEvent.click(screen.getByRole('button', {name: 'Сохранить оформление'}));
  await waitFor(() => expect(apiRequest).toHaveBeenCalledWith('/auth/appearance', expect.objectContaining({method: 'PUT', body: expect.stringContaining('#123456')})));
  await screen.findByText('Настройки интерфейса сохранены');
  await userEvent.click(screen.getByRole('button', {name: 'Стандартное оформление'}));
  await waitFor(() => expect(apiRequest).toHaveBeenLastCalledWith('/auth/appearance', {method: 'PUT', body: JSON.stringify({light: null, dark: null, font_size: 13, font_weight: 400})}));
});

it('saves font size and weight together with the existing palette', async () => {
  renderWithProviders(<AppearanceSettings username="font-tester" />);
  await screen.findByLabelText('Светлая: Основной цвет');
  await userEvent.selectOptions(screen.getByLabelText('Размер шрифта'), '18');
  await userEvent.selectOptions(screen.getByLabelText('Жирность шрифта'), '600');
  expect(screen.getByText('Пример текста: Склад · Материалы · 12345')).toHaveStyle({fontSize: '18px', fontWeight: '600'});
  await userEvent.click(screen.getByRole('button', {name: 'Сохранить оформление'}));
  await waitFor(() => expect(apiRequest).toHaveBeenLastCalledWith('/auth/appearance', {
    method: 'PUT', body: JSON.stringify({light: null, dark: null, font_size: 18, font_weight: 600}),
  }));
});
