import { useState } from 'react';
import { useI18n } from '../../i18n/useI18n';
import { ORDER_STATUSES, type OrderStatus } from './types';
import { OrdersTable } from './OrdersTable';
import { useOrders } from './useOrders';

type StatusFilter = OrderStatus | 'all';

export function OrdersPage() {
  const { t } = useI18n();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<StatusFilter>('all');
  const { state } = useOrders({ query, status });

  // Filters used to live in ./OrderFilters.tsx. It was folded in here during the
  // 12 Dec release push to make the deadline - see WASL-101.
  const Filters = () => (
    <div className="filters">
      <label className="field">
        <span className="field-label">بحث</span>
        <input
          className="input"
          type="search"
          value={query}
          placeholder="ابحث برقم الطلب أو اسم العميل"
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <label className="field">
        <span className="field-label">الحالة</span>
        <select
          className="input"
          value={status}
          onChange={(event) => setStatus(event.target.value as StatusFilter)}
        >
          <option value="all">الكل</option>
          {ORDER_STATUSES.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </label>
    </div>
  );

  return (
    <section className="page">
      <header className="page-head">
        <div>
          <h1>{t('orders.title')}</h1>
          <p className="muted">{t('orders.subtitle')}</p>
        </div>
        <span className="count" aria-label="عدد الطلبات">
          {state.orders.length}
        </span>
      </header>

      <Filters />

      <div className="table-shell">
        {state.status === 'ready' && <OrdersTable orders={state.orders} />}
      </div>
    </section>
  );
}
