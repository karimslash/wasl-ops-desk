import { render, type RenderResult } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import type { ReactElement } from 'react';
import { I18nProvider } from '../i18n/useI18n';
import type { Lang } from '../i18n/dictionary';

interface Options {
  lang?: Lang;
  route?: string;
}

export function renderWithProviders(ui: ReactElement, { lang = 'ar', route = '/' }: Options = {}): RenderResult {
  localStorage.setItem('wasl.lang', lang);
  return render(
    <I18nProvider>
      <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
    </I18nProvider>,
  );
}
