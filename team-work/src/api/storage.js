// Backend yo'q: barcha ma'lumot brauzerning localStorage'ida saqlanadi (Ibrohimning StoreContext'i kabi).
// Har bir «jadval» — bitta kalit ostidagi massiv. Funksiyalar async: keyin haqiqiy backend ulansa,
// chaqiruvchi kod (AuthContext, sahifalar) o'zgarmaydi.

export const TABLES = {
  users: 'lala_store_users_v1',
  orders: 'lala_store_orders_v1', // yozishni Muzaffar qiladi (buyurtma berilganda), kabinet faqat o'qiydi
  profiles: 'lala_store_profiles_v1',
  subscribers: 'lala_store_subscribers_v1',
}

// Birinchi ishga tushishda bitta admin yaratiladi, aks holda admin panelga hech kim kira olmaydi.
// DIQQAT: bu o'quv loyiha uchun ochiq (demo) hisob. Haqiqiy saytda bunday qilinmaydi.
const SEED_USERS = [
  {
    id: 'admin-1',
    email: 'admin@lala.uz',
    password: 'admin123',
    fullName: 'Администратор',
    phone: '',
    role: 'admin',
    blocked: false,
    createdAt: '2026-12-01T00:00:00.000Z',
  },
]
const SEEDS = { users: SEED_USERS }

function read(table) {
  const key = TABLES[table]
  let raw
  try {
    raw = localStorage.getItem(key)
  } catch {
    throw new Error("Brauzer xotirasiga kirib bo'lmadi")
  }
  if (raw === null) {
    const seed = SEEDS[table] ?? []
    if (seed.length) write(table, seed)
    return [...seed]
  }
  try {
    const data = JSON.parse(raw)
    return Array.isArray(data) ? data : []
  } catch {
    return [] // buzilgan yozuv: bo'sh jadval deb olamiz
  }
}

function write(table, rows) {
  try {
    localStorage.setItem(TABLES[table], JSON.stringify(rows))
  } catch {
    throw new Error("Ma'lumotni saqlab bo'lmadi: brauzer xotirasi to'lgan yoki yopiq")
  }
}

const newId = () =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`

const same = (a, b) => String(a) === String(b)

export async function listRows(table) {
  return read(table)
}

export async function findRow(table, predicate) {
  return read(table).find(predicate) ?? null
}

export async function filterRows(table, predicate) {
  return read(table).filter(predicate)
}

export async function insertRow(table, data) {
  const row = { ...data, id: newId() }
  write(table, [...read(table), row])
  return row
}

export async function patchRow(table, id, patch) {
  const rows = read(table)
  const index = rows.findIndex((r) => same(r.id, id))
  if (index === -1) throw new Error('Yozuv topilmadi')
  const updated = { ...rows[index], ...patch, id: rows[index].id }
  rows[index] = updated
  write(table, rows)
  return updated
}

export async function removeRow(table, id) {
  write(
    table,
    read(table).filter((r) => !same(r.id, id)),
  )
}

// Foydalanuvchiga tegishli yozuvlar (userId turi son yoki matn bo'lishi mumkin)
export function filterByUserId(table, userId) {
  return filterRows(table, (r) => same(r.userId, userId))
}
