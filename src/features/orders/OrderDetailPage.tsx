import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchOrder } from '../../lib/api';
import { formatDate, formatMoney } from '../../lib/format';
import { useI18n } from '../../i18n/useI18n';
import type { Order } from './types';

export function OrderDetailPage() {
  const { orderId = '' } = useParams();
  const { t, lang } = useI18n();
  const [order, setOrder] = useState<Order | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setFailed(false);
    fetchOrder(orderId, controller.signal)
      .then(setOrder)
      .catch(() => setFailed(true));
    return () => controller.abort();
  }, [orderId]);

  if (failed) {
    return (
      <section className="page">
        <p className="muted">الطلب غير موجود.</p>
        <Link className="row-link" to="/">
          {t('common.back')}
        </Link>
      </section>
    );
  }

  if (!order) {
    return (
      <section className="page">
        <p className="muted">جارٍ التحميل…</p>
      </section>
    );
  }

  return (
    <section className="page">
      <header className="page-head">
        <div>
          <h1>{order.reference}</h1>
          <p className="muted">{order.customerName}</p>
        </div>
        <span className="badge tone-blue">{order.status}</span>
      </header>

      <dl className="detail-grid">
        <dt>المدينة</dt>
        <dd>{order.city}</dd>
        <dt>السائق</dt>
        <dd>{order.driverName ?? 'لم يُسند'}</dd>
        <dt>عدد القطع</dt>
        <dd className="num">{order.itemsCount}</dd>
        <dt>المبلغ</dt>
        <dd className="num">{formatMoney(order.codAmount, lang)}</dd>
        <dt>تاريخ الإنشاء</dt>
        <dd className="num">{formatDate(order.createdAt, lang)}</dd>
      </dl>

      <Link className="row-link" to="/">
        {t('common.back')}
      </Link>
    </section>
  );
}
