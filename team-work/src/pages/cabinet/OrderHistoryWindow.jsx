import { FormError } from '../auth/formParts'
import CabinetModal from './CabinetModal'
import { OrderGroup } from './ordersParts'
import { useUserOrders } from './useUserOrders'

// «История заказов»: yetkazib berilgan buyurtmalar
export default function OrderHistoryWindow({ onClose, onRepeatOrder }) {
  const { orders, loading, error } = useUserOrders()

  return (
    <CabinetModal title="История заказов" wide onClose={onClose}>
      <FormError message={error} />
      {loading ? (
        <p className="text-center text-sm text-[#33394f]">Загрузка…</p>
      ) : (
        <OrderGroup
          title="Выполненные заказы"
          orders={orders.filter((o) => o.status === 'delivered')}
          onRepeatOrder={onRepeatOrder}
        />
      )}
    </CabinetModal>
  )
}
