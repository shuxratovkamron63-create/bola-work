import React, { useMemo, useState } from 'react';
import {
  Search,
  ShoppingBag,
  PackageCheck,
  Truck,
  XCircle,
  Wallet,
} from 'lucide-react';
import { useStore, ORDER_STATUS_FLOW, ORDER_STATUS_LABELS } from '../../context/StoreContext.jsx';

const money = (n) => `${Number(n || 0).toLocaleString('ru-RU')} ₽`;

const dateFmt = (iso, withTime = false) => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return withTime ? d.toLocaleString('ru-RU') : d.toLocaleDateString('ru-RU');
};

function normStatus(status) {
  const raw = String(status ?? '').trim().toLowerCase();
  const map = {
    paid: 'paid',
    'оплачен': 'paid',
    shipped: 'shipped',
    'отправлен': 'shipped',
    delivered: 'delivered',
    'доставлен': 'delivered',
    'выполнен': 'delivered',
    cancelled: 'cancelled',
    canceled: 'cancelled',
    'отменён': 'cancelled',
    'отменен': 'cancelled',
  };
  return map[raw] ?? 'paid';
}

const STATUS_META = {
  paid: { icon: Wallet, className: 'is-paid' },
  shipped: { icon: Truck, className: 'is-shipped' },
  delivered: { icon: PackageCheck, className: 'is-delivered' },
  cancelled: { icon: XCircle, className: 'is-cancelled' },
};

const ADMIN_ORDERS_MENU = [
  { label: 'Dashboard', owner: 'Muhammadsoli' },
  { label: 'Mahsulotlar', owner: 'Asadbek' },
  { label: 'Kategoriyalar', owner: 'Ibrohim' },
  { label: 'Podborkalar', owner: 'Ismatilla' },
  { label: 'Banner', owner: 'Ismatilla' },
  { label: 'Buyurtmalar', owner: 'Muzaffar', active: true },
  { label: 'Foydalanuvchilar', owner: 'Mubina' },
  { label: 'Yangiliklar', owner: 'Azizbek' },
  { label: 'Sharhlar', owner: 'Azizbek' },
  { label: 'Savollar', owner: 'Azizbek' },
  { label: 'Obunachilar', owner: 'Ismatilla' },
  { label: 'Litsenziyalar', owner: 'Muhammadsoli' },
];

const ADMIN_ORDERS_CSS = `
.lala-aord {
  width: 100%;
  background: #ffffff;
  border-radius: 14px;
  border: 1px solid #e6e8f0;
  overflow: hidden;
  display: grid;
  grid-template-columns: 1fr;
}
.lala-aord--with-sidebar { grid-template-columns: 250px 1fr; min-height: 580px; }
.lala-aord__sidebar { background: #282c3e; color: #ffffff; padding: 20px 14px; }
.lala-aord__brand { font-size: 18px; font-weight: 800; padding: 0 10px 16px; color: #ffffff; }
.lala-aord__menu { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }
.lala-aord__menu-item {
  display: flex; align-items: center; justify-content: space-between;
  padding: 8px 12px; border-radius: 8px; font-size: 13px; color: #d6daea;
}
.lala-aord__menu-owner { font-size: 11px; color: #8f96ad; }
.lala-aord__menu-item.is-active { background: #ffd966; color: #1f222e; font-weight: 700; }
.lala-aord__menu-item.is-active .lala-aord__menu-owner { color: #2b2e3d; font-weight: 700; }
.lala-aord__content { padding: 22px 24px; }
.lala-aord__top { margin-bottom: 16px; }
.lala-aord__title { margin: 0; font-size: 22px; font-weight: 700; color: #222533; }
.lala-aord__subtitle { margin: 4px 0 0; font-size: 12.5px; color: #7c8292; line-height: 1.45; }
.lala-aord__toolbar { display: flex; align-items: center; gap: 12px; margin-bottom: 18px; flex-wrap: wrap; }
.lala-aord__search { position: relative; flex: 1; min-width: 200px; }
.lala-aord__search-icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: #8f95a5; }
.lala-aord__search-input {
  width: 100%; box-sizing: border-box; border: 1px solid #dfe2eb; background: #f5f6f9;
  border-radius: 8px; padding: 9px 12px 9px 36px; font-size: 13.5px; color: #222533; outline: none;
}
.lala-aord__search-input:focus { background: #fff; border-color: #ffd24d; }
.lala-aord__filter {
  border: 1px solid #dfe2eb; background: #fff; border-radius: 8px; padding: 9px 12px;
  font-size: 13px; color: #2c3040; outline: none; cursor: pointer;
}
.lala-aord__filter:focus { border-color: #ffd24d; }
.lala-aord__empty {
  border: 1px dashed #dce0ea; border-radius: 12px; padding: 48px 20px; text-align: center; background: #f8f9fb;
}
.lala-aord__empty-icon {
  width: 62px; height: 62px; border-radius: 50%; background: #fff4cc; color: #222533;
  display: inline-flex; align-items: center; justify-content: center; margin-bottom: 12px;
}
.lala-aord__empty h3 { margin: 0 0 6px; font-size: 16px; color: #222533; }
.lala-aord__empty p { margin: 0; font-size: 13px; color: #6b7182; }
.lala-aord__list { display: flex; flex-direction: column; gap: 12px; }
.lala-aord__card { border: 1px solid #eaecf2; border-radius: 12px; padding: 14px 16px; background: #fff; }
.lala-aord__card-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.lala-aord__card-id { font-size: 14px; font-weight: 700; color: #222533; }
.lala-aord__card-date { font-size: 12px; color: #8c92a2; margin-top: 2px; }
.lala-aord__card-right { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.lala-aord__badge {
  display: inline-flex; align-items: center; gap: 5px; border-radius: 999px;
  padding: 5px 11px; font-size: 12px; font-weight: 700;
}
.lala-aord__badge.is-paid { background: #eaf3ff; color: #2f6fd0; }
.lala-aord__badge.is-shipped { background: #fff3e0; color: #c47a1b; }
.lala-aord__badge.is-delivered { background: #eefbf0; color: #2f7a3f; }
.lala-aord__badge.is-cancelled { background: #fdecec; color: #c53a3a; }
.lala-aord__status-select {
  border: 1px solid #dfe2eb; border-radius: 8px; padding: 7px 10px; font-size: 12.5px;
  color: #2c3040; background: #fff; outline: none; cursor: pointer;
}
.lala-aord__status-select:focus { border-color: #ffd24d; }
.lala-aord__meta { display: flex; flex-wrap: wrap; gap: 6px 18px; margin-top: 10px; font-size: 12.5px; color: #5b6070; }
.lala-aord__meta strong { color: #222533; }
.lala-aord__items { margin-top: 10px; display: flex; flex-wrap: wrap; gap: 6px; }
.lala-aord__item-chip {
  background: #f5f6f9; border-radius: 999px; padding: 4px 10px; font-size: 11.5px; color: #5b6070;
  white-space: nowrap;
}
.lala-aord__total { margin-left: auto; font-size: 15px; font-weight: 800; color: #222533; }
.lala-aord__card-foot {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  margin-top: 12px; padding-top: 12px; border-top: 1px solid #f1f2f6;
}
@media (max-width: 900px) {
  .lala-aord--with-sidebar { grid-template-columns: 1fr; }
  .lala-aord__sidebar { display: none; }
}
`;

if (typeof document !== 'undefined' && !document.getElementById('lala-admin-orders-style')) {
  const style = document.createElement('style');
  style.id = 'lala-admin-orders-style';
  style.textContent = ADMIN_ORDERS_CSS;
  document.head.appendChild(style);
}

export function AdminOrdersPage({ showSidebar = true }) {
  const { orders, updateOrderStatus } = useStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((order) => {
      const status = normStatus(order.status);
      if (statusFilter !== 'all' && status !== statusFilter) return false;
      if (!q) return true;
      const haystack = [
        order.id,
        order.customer?.fullName,
        order.customer?.phone,
        order.customer?.email,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [orders, search, statusFilter]);

  const counts = useMemo(() => {
    const base = { paid: 0, shipped: 0, delivered: 0, cancelled: 0 };
    orders.forEach((order) => {
      base[normStatus(order.status)] += 1;
    });
    return base;
  }, [orders]);

  return (
    <div className={`lala-aord ${showSidebar ? 'lala-aord--with-sidebar' : ''}`}>
      {showSidebar && (
        <aside className="lala-aord__sidebar">
          <div className="lala-aord__brand">Lala admin</div>
          <ul className="lala-aord__menu">
            {ADMIN_ORDERS_MENU.map((item) => (
              <li
                key={item.label}
                className={`lala-aord__menu-item ${item.active ? 'is-active' : ''}`}
              >
                <span>{item.label}</span>
                <span className="lala-aord__menu-owner">{item.owner}</span>
              </li>
            ))}
          </ul>
        </aside>
      )}

      <div className="lala-aord__content">
        <div className="lala-aord__top">
          <h1 className="lala-aord__title">Buyurtmalar — Заказы</h1>
          <p className="lala-aord__subtitle">
            Список заказов и управление статусом: «Оплачен» → «Отправлен» → «Доставлен»
            или «Отменён». Изменённый статус виден покупателю в личном кабинете.
          </p>
        </div>

        <div className="lala-aord__toolbar">
          <div className="lala-aord__search">
            <Search size={16} className="lala-aord__search-icon" />
            <input
              className="lala-aord__search-input"
              placeholder="Поиск по номеру, имени, телефону…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="lala-aord__filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Фильтр по статусу"
          >
            <option value="all">Все статусы ({orders.length})</option>
            <option value="paid">Оплачен ({counts.paid})</option>
            <option value="shipped">Отправлен ({counts.shipped})</option>
            <option value="delivered">Доставлен ({counts.delivered})</option>
            <option value="cancelled">Отменён ({counts.cancelled})</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="lala-aord__empty">
            <div className="lala-aord__empty-icon">
              <ShoppingBag size={30} strokeWidth={1.6} />
            </div>
            <h3>{orders.length === 0 ? 'Пока нет заказов' : 'Ничего не найдено'}</h3>
            <p>
              {orders.length === 0
                ? 'Заказы из корзины появятся здесь автоматически.'
                : 'Попробуйте изменить запрос или фильтр по статусу.'}
            </p>
          </div>
        ) : (
          <div className="lala-aord__list">
            {filtered.map((order) => {
              const status = normStatus(order.status);
              const meta = STATUS_META[status] || STATUS_META.paid;
              const StatusIcon = meta.icon;
              const items = Array.isArray(order.items) ? order.items : [];
              const itemsCount =
                order.itemsCount ?? items.reduce((sum, i) => sum + (Number(i.quantity) || 1), 0);
              const total =
                order.total ?? items.reduce((sum, i) => sum + (Number(i.price) || 0) * (Number(i.quantity) || 1), 0);
              return (
                <div className="lala-aord__card" key={order.id}>
                  <div className="lala-aord__card-head">
                    <div>
                      <div className="lala-aord__card-id">Заказ #{order.id}</div>
                      <div className="lala-aord__card-date">
                        {dateFmt(order.createdAt, true)}
                      </div>
                    </div>
                    <div className="lala-aord__card-right">
                      <span className={`lala-aord__badge ${meta.className}`}>
                        <StatusIcon size={13} />
                        {ORDER_STATUS_LABELS[status] || status}
                      </span>
                      <select
                        className="lala-aord__status-select"
                        value={status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                        aria-label={`Изменить статус заказа ${order.id}`}
                      >
                        {ORDER_STATUS_FLOW.map((key) => (
                          <option key={key} value={key}>
                            {ORDER_STATUS_LABELS[key]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="lala-aord__meta">
                    <span>
                      Покупатель: <strong>{order.customer?.fullName || '—'}</strong>
                    </span>
                    {order.customer?.phone && <span>{order.customer.phone}</span>}
                    {order.region && <span>Регион: {order.region}</span>}
                    <span>{itemsCount} шт.</span>
                  </div>

                  {items.length > 0 && (
                    <div className="lala-aord__items">
                      {items.slice(0, 4).map((item, i) => (
                        <span className="lala-aord__item-chip" key={`${item.productId || item.name}-${i}`}>
                          {item.name}
                          {item.size ? ` · р.${item.size}` : ''} × {item.quantity}
                        </span>
                      ))}
                      {items.length > 4 && (
                        <span className="lala-aord__item-chip">+{items.length - 4}</span>
                      )}
                    </div>
                  )}

                  <div className="lala-aord__card-foot">
                    <span className="lala-aord__card-date">
                      {order.payment ? `Оплата: ${order.payment}` : ''}
                      {order.delivery && ` · ${order.delivery}`}
                    </span>
                    <span className="lala-aord__total">{money(total)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminOrdersPage;
