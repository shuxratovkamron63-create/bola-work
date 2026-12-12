// «Профиль заказов»: foydalanuvchining yetkazish profillari (`profiles` jadvali, localStorage'da)
//   { id, userId, name, type, fullName, email, phone, zip, location, city, address, updatedAt }
import { filterByUserId, insertRow, patchRow, removeRow } from './storage'

export function getProfilesByUser(userId) {
  return filterByUserId('profiles', userId)
}

export function createProfile(userId, data) {
  return insertRow('profiles', {
    type: 'Физическое лицо',
    ...data,
    userId,
    updatedAt: new Date().toISOString(),
  })
}

export function updateProfile(id, data) {
  return patchRow('profiles', id, { ...data, updatedAt: new Date().toISOString() })
}

export function deleteProfile(id) {
  return removeRow('profiles', id)
}
