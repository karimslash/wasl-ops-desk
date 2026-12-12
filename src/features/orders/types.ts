export type OrderStatus = 'new' | 'picking' | 'in_transit' | 'delivered' | 'failed';

export interface Order {
  id: string;
  reference: string;
  customerName: string;
  city: string;
  status: OrderStatus;
  codAmount: number;
  itemsCount: number;
  driverName: string | null;
  createdAt: string;
}

export const ORDER_STATUSES: OrderStatus[] = [
  'new',
  'picking',
  'in_transit',
  'delivered',
  'failed',
];
