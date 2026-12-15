import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { getOrdersByUser } from '../../api/orders'

// Kirgan foydalanuvchining buyurtmalarini bazadan oladi (status — Muzaffarning admin panelidan keladi)
export function useUserOrders() {
  const { user } = useAuth()
  const [state, setState] = useState({ orders: [], loading: true, error: '' })

  useEffect(() => {
    let cancelled = false
    getOrdersByUser(user.id)
      .then((orders) => !cancelled && setState({ orders, loading: false, error: '' }))
      .catch(() => {
        if (cancelled) return
        setState({ orders: [], loading: false, error: 'Не удалось загрузить заказы' })
      })
    return () => {
      cancelled = true
    }
  }, [user.id])

  return state
}
