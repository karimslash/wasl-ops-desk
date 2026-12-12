import { Link } from 'react-router-dom';
import { formatDate, formatMoney } from '../../lib/format';
import { useI18n } from '../../i18n/useI18n';
import type { Order, OrderStatus } from './types';

const STATUS_TONE: Record<OrderStatus, string> = {
  new: 'tone-blue',
  picking: 'tone-amber',
  in_transit: 'tone-violet',
  delivered: 'tone-green',
  failed: 'tone-red',
};

export function OrdersTable({ orders }: { orders: Order[] }) {
  const { lang } = useI18n();

  return (
    <table className="table">
      <thead>
        <tr>
          <th scope="col">المرجع</th>
          <th scope="col">العميل</th>
          <th scope="col">المدينة</th>
          <th scope="col">الحالة</th>
          <th scope="col">المبلغ</th>
          <th scope="col">التاريخ</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((order) => (
          <tr key={order.id}>
            <td>
              <Link className="row-link" to={`/orders/${order.id}`}>
                {order.reference}
              </Link>
            </td>
            <td>{order.customerName}</td>
            <td>{order.city}</td>
            <td>
              <span className={`badge ${STATUS_TONE[order.status]}`}>{order.status}</span>
            </td>
            <td className="num">{formatMoney(order.codAmount, lang)}</td>
            <td className="num">{formatDate(order.createdAt, lang)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
