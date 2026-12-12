// Buyurtmalar: yozishni Muzaffar qiladi (localStorage, kalit `lala_store_orders_v1`), kabinet faqat o'qiydi.
// Taxmin qilingan tuzilma (Muzaffar bilan kelishish kerak):
//   { id, userId, status, createdAt, total?, items: [{ name, price, quantity, size?, image? }] }
// status: 'paid' | 'shipped' | 'delivered' | 'cancelled' (yoki ruscha: «Оплачен», «Отправлен», «Доставлен», «Отменён»)
import { filterByUserId } from './storage'

const STATUS_ALIASES = {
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
}

export function normalizeStatus(status) {
  return STATUS_ALIASES[String(status ?? '').trim().toLowerCase()] ?? 'paid'
}

function normalizeOrder(order) {
  const items = Array.isArray(order.items) ? order.items : []
  const itemsCount = items.reduce((sum, i) => sum + (Number(i.quantity) || 1), 0)
  const total =
    order.total ?? items.reduce((sum, i) => sum + (Number(i.price) || 0) * (Number(i.quantity) || 1), 0)
  return { ...order, items, itemsCount, total, status: normalizeStatus(order.status) }
}

export async function getOrdersByUser(userId) {
  const list = await filterByUserId('orders', userId)
  return list
    .map(normalizeOrder)
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
}
