import { describe, expect, it } from 'vitest';
import { formatDate, formatMoney } from './format';

describe('formatMoney', () => {
  it('renders Saudi riyals with Latin digits in both languages', () => {
    expect(formatMoney(1500, 'en')).toMatch(/1,500/);
    expect(formatMoney(1500, 'ar')).toMatch(/1,500/);
  });

  it('drops the halalas on cash-on-delivery totals', () => {
    expect(formatMoney(189.4, 'en')).not.toMatch(/\.4/);
  });
});

describe('formatDate', () => {
  it('renders a readable date with the year', () => {
    expect(formatDate('2026-12-22T08:15:00Z', 'en')).toMatch(/2026/);
    expect(formatDate('2026-12-22T08:15:00Z', 'ar')).toMatch(/2026/);
  });
});
