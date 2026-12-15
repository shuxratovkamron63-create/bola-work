import { useState } from 'react'
import { FormError } from '../auth/formParts'
import CabinetModal from './CabinetModal'
import { OrderGroup } from './ordersParts'
import { useUserOrders } from './useUserOrders'

// «Текущие заказы»: «Оплачен, формируется к отправке» va «Отправлен»; ikkinchi tab — «Отмененные заказы»
//   onRepeatOrder(order) — savatga qaytadan qo'shish (Muzaffarning CartContext'i ulanganda beriladi)
export default function CurrentOrdersWindow({ onClose, onRepeatOrder }) {
  const { orders, loading, error } = useUserOrders()
  const [tab, setTab] = useState('current')

  const byStatus = (s) => orders.filter((o) => o.status === s)

  return (
    <CabinetModal title="Текущие заказы" wide onClose={onClose}>
      <div role="tablist" className="mb-5 flex justify-center gap-6 text-sm">
        {[
          ['current', 'Текущие заказы'],
          ['cancelled', 'Отмененные заказы'],
        ].map(([key, label]) => (
          <button
            key={key}
            role="tab"
            type="button"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={`text-[#33394f] ${tab === key ? 'font-bold underline' : 'opacity-70 hover:opacity-100'}`}
          >
            {label}
          </button>
        ))}
      </div>

      <FormError message={error} />
      {loading ? (
        <p className="text-center text-sm text-[#33394f]">Загрузка…</p>
      ) : tab === 'current' ? (
        <div className="flex flex-col gap-5">
          <OrderGroup
            title="Заказы в статусе “Оплачен, формируется к отправке”"
            orders={byStatus('paid')}
            onRepeatOrder={onRepeatOrder}
          />
          <OrderGroup
            title="Заказы в статусе “Отправлен”"
            orders={byStatus('shipped')}
            onRepeatOrder={onRepeatOrder}
          />
        </div>
      ) : (
        <OrderGroup
          title="Отмененные заказы"
          orders={byStatus('cancelled')}
          onRepeatOrder={onRepeatOrder}
        />
      )}
    </CabinetModal>
  )
}
