import type { Order, OrderStatus } from '../features/orders/types';

/**
 * Stand-in for the ops API while the real endpoints are still behind the VPN.
 * Shapes here match the contract in docs/onboarding.md.
 */

export class ApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

const ORDERS: Order[] = [
  { id: 'o-1041', reference: 'WSL-1041', customerName: 'نورة القحطاني', city: 'الرياض', status: 'in_transit', codAmount: 189, itemsCount: 2, driverName: 'سعد العتيبي', createdAt: '2026-12-22T08:15:00Z' },
  { id: 'o-1042', reference: 'WSL-1042', customerName: 'Faisal Al-Dossari', city: 'الدمام', status: 'new', codAmount: 340, itemsCount: 1, driverName: null, createdAt: '2026-12-22T09:02:00Z' },
  { id: 'o-1043', reference: 'WSL-1043', customerName: 'هند الشمري', city: 'جدة', status: 'delivered', codAmount: 95, itemsCount: 3, driverName: 'ماجد الحربي', createdAt: '2026-12-21T14:40:00Z' },
  { id: 'o-1044', reference: 'WSL-1044', customerName: 'عبدالله الغامدي', city: 'الخبر', status: 'failed', codAmount: 120, itemsCount: 1, driverName: 'ماجد الحربي', createdAt: '2026-12-21T16:05:00Z' },
  { id: 'o-1045', reference: 'WSL-1045', customerName: 'Sara Al-Mutairi', city: 'الرياض', status: 'picking', codAmount: 460, itemsCount: 5, driverName: null, createdAt: '2026-12-22T10:20:00Z' },
  { id: 'o-1046', reference: 'WSL-1046', customerName: 'محمد الزهراني', city: 'مكة المكرمة', status: 'in_transit', codAmount: 75, itemsCount: 1, driverName: 'سعد العتيبي', createdAt: '2026-12-22T11:48:00Z' },
  { id: 'o-1047', reference: 'WSL-1047', customerName: 'ريم العنزي', city: 'الرياض', status: 'delivered', codAmount: 250, itemsCount: 2, driverName: 'فهد القحطاني', createdAt: '2026-12-20T09:30:00Z' },
  { id: 'o-1048', reference: 'WSL-1048', customerName: 'Yousef Al-Otaibi', city: 'المدينة المنورة', status: 'new', codAmount: 610, itemsCount: 4, driverName: null, createdAt: '2026-12-22T12:10:00Z' },
  { id: 'o-1049', reference: 'WSL-1049', customerName: 'لمى السبيعي', city: 'جدة', status: 'picking', codAmount: 210, itemsCount: 2, driverName: null, createdAt: '2026-12-22T12:44:00Z' },
  { id: 'o-1050', reference: 'WSL-1050', customerName: 'خالد الدوسري', city: 'الدمام', status: 'delivered', codAmount: 88, itemsCount: 1, driverName: 'فهد القحطاني', createdAt: '2026-12-19T17:20:00Z' },
  { id: 'o-1051', reference: 'WSL-1051', customerName: 'Abeer Al-Harbi', city: 'الخبر', status: 'failed', codAmount: 175, itemsCount: 2, driverName: 'ماجد الحربي', createdAt: '2026-12-21T18:55:00Z' },
  { id: 'o-1052', reference: 'WSL-1052', customerName: 'طلال المطيري', city: 'الرياض', status: 'in_transit', codAmount: 530, itemsCount: 3, driverName: 'سعد العتيبي', createdAt: '2026-12-22T13:05:00Z' },
  { id: 'o-1053', reference: 'WSL-1053', customerName: 'منى البلوي', city: 'جدة', status: 'new', codAmount: 145, itemsCount: 1, driverName: null, createdAt: '2026-12-22T13:40:00Z' },
  { id: 'o-1054', reference: 'WSL-1054', customerName: 'Nawaf Al-Shehri', city: 'الرياض', status: 'delivered', codAmount: 320, itemsCount: 2, driverName: 'فهد القحطاني', createdAt: '2026-12-18T10:15:00Z' },
];

let failNextRequest = false;

/** Test and demo hook: the next fetch rejects the way the real service does on 503. */
export function __setFailNextRequest(value: boolean): void {
  failNextRequest = value;
}

function wait(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener(
      'abort',
      () => {
        clearTimeout(timer);
        reject(new DOMException('Aborted', 'AbortError'));
      },
      { once: true },
    );
  });
}

export interface OrdersQuery {
  query?: string;
  status?: OrderStatus | 'all';
  signal?: AbortSignal;
}

export async function fetchOrders({ query = '', status = 'all', signal }: OrdersQuery): Promise<Order[]> {
  await wait(320, signal);

  if (failNextRequest) {
    failNextRequest = false;
    throw new ApiError('ORDERS_SERVICE_UNAVAILABLE');
  }

  const needle = query.trim().toLowerCase();

  return ORDERS.filter((order) => {
    const matchesStatus = status === 'all' || order.status === status;
    const matchesQuery =
      needle === '' ||
      order.reference.toLowerCase().includes(needle) ||
      order.customerName.toLowerCase().includes(needle);
    return matchesStatus && matchesQuery;
  });
}

export async function fetchOrder(id: string, signal?: AbortSignal): Promise<Order> {
  await wait(240, signal);
  const order = ORDERS.find((candidate) => candidate.id === id);
  if (!order) throw new ApiError('ORDER_NOT_FOUND');
  return order;
}
