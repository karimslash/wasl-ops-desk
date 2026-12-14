import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { OrdersTable } from './OrdersTable';
import { renderWithProviders } from '../../test/renderWithProviders';
import type { Order } from './types';

const orders: Order[] = [
  {
    id: 'o-1',
    reference: 'WSL-2001',
    customerName: 'نورة القحطاني',
    city: 'الرياض',
    status: 'in_transit',
    codAmount: 189,
    itemsCount: 2,
    driverName: 'سعد العتيبي',
    createdAt: '2026-12-22T08:15:00Z',
  },
  {
    id: 'o-2',
    reference: 'WSL-2002',
    customerName: 'Faisal Al-Dossari',
    city: 'الدمام',
    status: 'new',
    codAmount: 340,
    itemsCount: 1,
    driverName: null,
    createdAt: '2026-12-22T09:02:00Z',
  },
];

describe('OrdersTable', () => {
  it('renders one row per order with the reference and customer', () => {
    renderWithProviders(<OrdersTable orders={orders} />);

    expect(screen.getAllByRole('row')).toHaveLength(3); // header + 2 orders
    expect(screen.getByText('WSL-2001')).toBeInTheDocument();
    expect(screen.getByText('Faisal Al-Dossari')).toBeInTheDocument();
  });

  it('links each reference to its order page', () => {
    renderWithProviders(<OrdersTable orders={orders} />);

    expect(screen.getByRole('link', { name: 'WSL-2001' })).toHaveAttribute('href', '/orders/o-1');
  });

  it('formats the cash-on-delivery amount', () => {
    renderWithProviders(<OrdersTable orders={orders} />);

    expect(screen.getByText(/189/)).toBeInTheDocument();
  });
});
