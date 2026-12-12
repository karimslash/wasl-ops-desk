import { useCallback, useEffect, useState } from 'react';
import { fetchOrders } from '../../lib/api';
import type { Order, OrderStatus } from './types';

export type OrdersState =
  | { status: 'loading'; orders: Order[]; error: null }
  | { status: 'ready'; orders: Order[]; error: null }
  | { status: 'error'; orders: Order[]; error: string };

interface UseOrdersParams {
  query: string;
  status: OrderStatus | 'all';
}

export function useOrders({ query, status }: UseOrdersParams) {
  const [state, setState] = useState<OrdersState>({ status: 'loading', orders: [], error: null });
  const [attempt, setAttempt] = useState(0);

  const reload = useCallback(() => setAttempt((current) => current + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    setState((previous) => ({ status: 'loading', orders: previous.orders, error: null }));

    fetchOrders({ query, status, signal: controller.signal })
      .then((orders) => {
        if (!active) return;
        setState({ status: 'ready', orders, error: null });
      })
      .catch((error: unknown) => {
        if (!active) return;
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setState({
          status: 'error',
          orders: [],
          error: error instanceof Error ? error.message : 'UNKNOWN_ERROR',
        });
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [query, status, attempt]);

  return { state, reload };
}
