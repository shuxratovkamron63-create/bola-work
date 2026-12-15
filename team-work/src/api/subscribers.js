// Obuna: `subscribers` jadvali (Ismatilla ham bosh sahifadagi rassilkadan shu jadvalga email yozadi).
// Maydonlar: { id, email, name?, format?, rubrics?, userId?, createdAt }. Email bo'yicha takrorlanmaydi.
import { findRow, insertRow, patchRow } from './storage'

const normEmail = (email) => email.trim().toLowerCase()

export function getSubscriberByEmail(email) {
  const e = normEmail(email)
  return findRow('subscribers', (s) => s.email === e)
}

// Mavjud bo'lsa yangilaydi, bo'lmasa qo'shadi
export async function saveSubscription({ email, ...rest }) {
  const normalized = normEmail(email)
  const existing = await getSubscriberByEmail(normalized)
  if (existing) return patchRow('subscribers', existing.id, { ...rest, email: normalized })
  return insertRow('subscribers', { ...rest, email: normalized, createdAt: new Date().toISOString() })
}
