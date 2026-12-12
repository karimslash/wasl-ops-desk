import { Link, Route, Routes } from 'react-router-dom';
import { LanguageToggle } from './components/LanguageToggle';
import { useI18n } from './i18n/useI18n';
import { OrdersPage } from './features/orders/OrdersPage';
import { OrderDetailPage } from './features/orders/OrderDetailPage';

export function App() {
  const { t } = useI18n();

  return (
    <div className="app">
      <header className="app-header">
        <div className="brand">
          <span className="brand-mark">{t('app.name')}</span>
          <span className="brand-sub">{t('app.tagline')}</span>
        </div>
        <nav className="app-nav" aria-label={t('nav.orders')}>
          <Link to="/">{t('nav.orders')}</Link>
        </nav>
        <LanguageToggle />
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<OrdersPage />} />
          <Route path="/orders/:orderId" element={<OrderDetailPage />} />
          <Route path="*" element={<p className="muted">{t('common.notFound')}</p>} />
        </Routes>
      </main>
    </div>
  );
}
