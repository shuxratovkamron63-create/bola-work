import { useState } from 'react'

const money = (n) => `${Number(n).toLocaleString('ru-RU', { maximumFractionDigits: 2 })}р`
const date = (iso, withTime = false) => {
  if (!iso) return ''
  const d = new Date(iso)
  return withTime ? d.toLocaleString('ru-RU') : d.toLocaleDateString('ru-RU')
}

// 1 товар, 2 товара, 5 товаров
function itemsWord(n) {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return 'товар'
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'товара'
  return 'товаров'
}

// Bir statusdagi buyurtmalar bloki: «Заказы в статусе “Отправлен”»
export function OrderGroup({ title, orders, onRepeatOrder }) {
  return (
    <section className="rounded-lg bg-[#f4f4f4] p-4 sm:p-8">
      <h3 className="mb-4 text-lg font-bold text-[#33394f] sm:text-xl">{title}</h3>
      {orders.length === 0 ? (
        <p className="text-sm text-[#33394f99]">Заказов нет</p>
      ) : (
        <ul className="flex flex-col gap-5">
          {orders.map((order) => (
            <OrderRow key={order.id} order={order} onRepeatOrder={onRepeatOrder} />
          ))}
        </ul>
      )}
    </section>
  )
}

function OrderRow({ order, onRepeatOrder }) {
  const [open, setOpen] = useState(false)
  return (
    <li className="text-sm text-[#33394f]">
      <div className="flex flex-wrap justify-between gap-2 text-xs text-[#33394f99]">
        <span>
          Заказ #: {order.id} от {date(order.createdAt, true)}, {order.itemsCount}{' '}
          {itemsWord(order.itemsCount)} на сумму {money(order.total)}
        </span>
        {order.status === 'delivered' && (
          <span>Заказ выполнен {date(order.deliveredAt ?? order.createdAt)}</span>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-3">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="h-11 rounded-full bg-[#f7d05e] px-6 text-xs font-bold uppercase text-[#33394f] hover:brightness-95"
        >
          Подробнее о заказе
        </button>
        <button
          type="button"
          onClick={() => onRepeatOrder?.(order)}
          disabled={!onRepeatOrder}
          title={onRepeatOrder ? undefined : 'Появится после подключения корзины'}
          className="h-11 rounded-full bg-[#33394f] px-6 text-xs font-bold uppercase text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Повторить заказ
        </button>
      </div>

      {open && (
        <ul className="mt-3 divide-y divide-[#33394f1a] rounded-md bg-white px-3">
          {order.items.length === 0 && <li className="py-2 text-xs">Состав заказа недоступен</li>}
          {order.items.map((item, i) => (
            <li key={`${item.productId ?? item.name}-${i}`} className="flex justify-between gap-3 py-2 text-xs">
              <span>
                {item.name}
                {item.size ? `, размер ${item.size}` : ''} × {item.quantity ?? 1}
              </span>
              <span className="whitespace-nowrap font-bold">
                {money((Number(item.price) || 0) * (Number(item.quantity) || 1))}
              </span>
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}
