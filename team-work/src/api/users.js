// Foydalanuvchilar (`users` jadvali, localStorage'da). Email kichik harfda saqlanadi — katta/kichik harf farqsiz qidirish uchun.
import { findRow, insertRow, listRows, patchRow } from './storage'

const normEmail = (email) => email.trim().toLowerCase()

export function getUserByEmail(email) {
  const e = normEmail(email)
  return findRow('users', (u) => u.email === e)
}

export function getUserById(id) {
  return findRow('users', (u) => String(u.id) === String(id))
}

export function getUsers() {
  return listRows('users')
}

export function createUser(data) {
  return insertRow('users', {
    role: 'user',
    blocked: false,
    createdAt: new Date().toISOString(),
    ...data,
    email: normEmail(data.email),
  })
}

export function updateUser(id, patch) {
  return patchRow('users', id, patch.email ? { ...patch, email: normEmail(patch.email) } : patch)
}
