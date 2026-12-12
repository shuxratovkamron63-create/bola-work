import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { getUsers, updateUser } from '../../api/users'
import CabinetModal from '../../pages/cabinet/CabinetModal'

// Admin panel → «Foydalanuvchilar»: ro'yxat, qidiruv, admin qilish, bloklash.
// Chap menyu va /admin himoyasini Kamronbekning admin ramkasi beradi; bu sahifa faqat kontent qismi.
// Bloklangan foydalanuvchi «Вход»da xato oladi (AuthContext.login), sahifa yangilanganda esa tizimdan chiqariladi.

const FILTERS = [
  { key: 'all', label: 'Hammasi' },
  { key: 'admin', label: 'Adminlar' },
  { key: 'blocked', label: 'Bloklanganlar' },
]

// Parol admin sahifasiga umuman kerak emas: olishimiz bilan olib tashlaymiz
function withoutPassword(user) {
  const { password: _password, ...rest } = user
  return rest
}

const formatDate = (iso) => (iso ? new Date(iso).toLocaleDateString('ru-RU') : '—')

const errText = (err) => err.message

export default function AdminUsersPage() {
  const { user: me, isAdmin, loading: authLoading } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [pendingId, setPendingId] = useState(null)
  // Tasdiqlash oynasi: { user, action: 'makeAdmin' | 'removeAdmin' | 'block' | 'unblock' }
  const [confirm, setConfirm] = useState(null)

  const load = useCallback(async () => {
    try {
      const list = await getUsers()
      setUsers(list.map(withoutPassword))
      setError('')
    } catch (err) {
      setError(errText(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!isAdmin) return
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load()
  }, [isAdmin, load])

  // Faol (bloklanmagan) adminlar soni: kamida bittasi qolishi shart, aks holda hech kim panelga kira olmaydi
  const activeAdmins = useMemo(
    () => users.filter((u) => u.role === 'admin' && !u.blocked),
    [users],
  )

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return users
      .filter((u) => {
        if (filter === 'admin' && u.role !== 'admin') return false
        if (filter === 'blocked' && !u.blocked) return false
        if (!q) return true
        return [u.fullName, u.email, u.phone].some((v) => String(v ?? '').toLowerCase().includes(q))
      })
      .sort((a, b) => String(b.createdAt ?? '').localeCompare(String(a.createdAt ?? '')))
  }, [users, query, filter])

  const counts = {
    all: users.length,
    admin: users.filter((u) => u.role === 'admin').length,
    blocked: users.filter((u) => u.blocked).length,
  }

  // Tugma nima uchun o'chiq ekanini ko'rsatadi (bo'sh qator — bosish mumkin)
  function blockedReason(target, action) {
    if (String(target.id) === String(me.id)) return "O'zingizni o'zgartirib bo'lmaydi"
    const removesActiveAdmin =
      target.role === 'admin' && !target.blocked && (action === 'removeAdmin' || action === 'block')
    if (removesActiveAdmin && activeAdmins.length <= 1) {
      return 'Kamida bitta faol admin qolishi kerak'
    }
    return ''
  }

  const ACTIONS = {
    makeAdmin: { patch: { role: 'admin' }, done: 'admin qilindi' },
    removeAdmin: { patch: { role: 'user' }, done: 'adminlikdan olindi' },
    block: { patch: { blocked: true }, done: 'bloklandi' },
    unblock: { patch: { blocked: false }, done: 'blokdan chiqarildi' },
  }

  async function runAction() {
    const { user: target, action } = confirm
    setConfirm(null)
    setNotice('')
    setError('')
    // Qoida tasdiqlash oynasi ochiq turgan vaqtda ham o'zgargan bo'lishi mumkin — yana tekshiramiz
    const reason = blockedReason(target, action)
    if (reason) {
      setError(reason)
      return
    }
    setPendingId(target.id)
    try {
      const updated = await updateUser(target.id, ACTIONS[action].patch)
      setUsers((list) =>
        list.map((u) => (String(u.id) === String(target.id) ? withoutPassword(updated) : u)),
      )
      setNotice(`«${target.fullName || target.email}» ${ACTIONS[action].done}`)
    } catch (err) {
      setError(errText(err))
    } finally {
      setPendingId(null)
    }
  }

  if (authLoading) return <p className="p-6 text-sm text-[#33394f]">Yuklanmoqda…</p>

  // Backend yo'q, ma'lumot brauzerda — haqiqiy himoya bo'lmaydi, shuning uchun sahifa o'zi ham admin bo'lmaganga yopiq
  if (!isAdmin) {
    return (
      <div className="rounded-2xl border border-[#e6e8f0] bg-white p-8 text-center text-[#33394f]">
        Bu bo'limga faqat adminlar kira oladi.
      </div>
    )
  }

  return (
    <section className="rounded-2xl border border-[#e6e8f0] bg-white p-4 text-[#33394f] sm:p-6">
      <header className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Foydalanuvchilar</h1>
          <p className="text-sm text-[#33394f99]">Jami: {users.length}</p>
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ism, email yoki telefon bo'yicha qidirish…"
          aria-label="Foydalanuvchilarni qidirish"
          className="h-10 w-full rounded-full bg-[#f4f4f4] px-4 text-sm outline-none placeholder:text-[#33394f6b] focus:ring-2 focus:ring-[#f7d05e] sm:w-80"
        />
      </header>

      <div role="tablist" className="mb-4 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            role="tab"
            aria-selected={filter === f.key}
            onClick={() => setFilter(f.key)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              filter === f.key ? 'bg-[#f7d05e]' : 'bg-[#f4f4f4] hover:bg-[#ebebeb]'
            }`}
          >
            {f.label} <span className="opacity-60">{counts[f.key]}</span>
          </button>
        ))}
      </div>

      {error && (
        <p role="alert" className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className="mb-4 rounded-md bg-green-50 px-3 py-2 text-sm text-green-700">
          {notice}
        </p>
      )}

      {loading ? (
        <p className="py-10 text-center text-sm">Yuklanmoqda…</p>
      ) : visible.length === 0 ? (
        <p className="py-10 text-center text-sm text-[#33394f99]">Foydalanuvchilar topilmadi</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase text-[#33394f99]">
              <tr className="border-b border-[#e6e8f0]">
                <th className="py-2 pr-3 font-semibold">Foydalanuvchi</th>
                <th className="hidden py-2 pr-3 font-semibold md:table-cell">Telefon</th>
                <th className="hidden py-2 pr-3 font-semibold lg:table-cell">Ro'yxatdan o'tgan</th>
                <th className="hidden py-2 pr-3 font-semibold md:table-cell">Rol</th>
                <th className="hidden py-2 pr-3 font-semibold md:table-cell">Holat</th>
                <th className="hidden py-2 font-semibold md:table-cell">Amallar</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((u) => {
                const isMe = String(u.id) === String(me.id)
                const adminReason = blockedReason(u, u.role === 'admin' ? 'removeAdmin' : 'makeAdmin')
                const blockReason = blockedReason(u, u.blocked ? 'unblock' : 'block')
                const busy = pendingId === u.id
                const roleBadge = (
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                      u.role === 'admin' ? 'bg-[#f7d05e]' : 'bg-[#f4f4f4]'
                    }`}
                  >
                    {u.role === 'admin' ? 'Admin' : 'Foydalanuvchi'}
                  </span>
                )
                const statusBadge = (
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                      u.blocked ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-700'
                    }`}
                  >
                    {u.blocked ? 'Bloklangan' : 'Faol'}
                  </span>
                )
                const actions = (
                  <div className="flex flex-wrap gap-2">
                    <ActionButton
                      disabled={busy || !!adminReason}
                      title={adminReason}
                      onClick={() =>
                        setConfirm({ user: u, action: u.role === 'admin' ? 'removeAdmin' : 'makeAdmin' })
                      }
                    >
                      {u.role === 'admin' ? 'Adminlikdan olish' : 'Admin qilish'}
                    </ActionButton>
                    <ActionButton
                      danger={!u.blocked}
                      disabled={busy || !!blockReason}
                      title={blockReason}
                      onClick={() => setConfirm({ user: u, action: u.blocked ? 'unblock' : 'block' })}
                    >
                      {u.blocked ? 'Blokdan chiqarish' : 'Bloklash'}
                    </ActionButton>
                  </div>
                )
                return (
                  <tr key={u.id} className={`border-b border-[#e6e8f0] ${u.blocked ? 'bg-red-50/40' : ''}`}>
                    <td className="py-3 pr-3">
                      <div className="font-semibold">
                        {u.fullName || '—'} {isMe && <span className="text-xs font-normal text-[#33394f99]">(siz)</span>}
                      </div>
                      <div className="text-xs text-[#33394f99]">{u.email}</div>
                      <div className="mt-2 flex flex-wrap gap-1.5 md:hidden">
                        {roleBadge}
                        {statusBadge}
                      </div>
                      <div className="mt-2 md:hidden">{actions}</div>
                    </td>
                    <td className="hidden py-3 pr-3 md:table-cell">{u.phone || '—'}</td>
                    <td className="hidden py-3 pr-3 lg:table-cell">{formatDate(u.createdAt)}</td>
                    <td className="hidden py-3 pr-3 md:table-cell">{roleBadge}</td>
                    <td className="hidden py-3 pr-3 md:table-cell">{statusBadge}</td>
                    <td className="hidden py-3 md:table-cell">{actions}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {confirm && (
        <CabinetModal title="Tasdiqlang" onClose={() => setConfirm(null)}>
          <p className="mb-6 text-center text-sm">{confirmText(confirm)}</p>
          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={runAction}
              className="h-11 rounded-full bg-[#f7d05e] px-8 text-sm font-bold uppercase hover:brightness-95"
            >
              Ha
            </button>
            <button
              type="button"
              onClick={() => setConfirm(null)}
              className="h-11 rounded-full bg-[#33394f] px-8 text-sm font-bold uppercase text-white hover:opacity-90"
            >
              Bekor qilish
            </button>
          </div>
        </CabinetModal>
      )}
    </section>
  )
}

function ActionButton({ danger, children, ...props }) {
  return (
    <button
      type="button"
      className={`rounded-full border px-3 py-1.5 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-40 ${
        danger
          ? 'border-red-300 text-red-600 hover:bg-red-50'
          : 'border-[#33394f33] hover:bg-[#f4f4f4]'
      }`}
      {...props}
    >
      {children}
    </button>
  )
}

function confirmText({ user, action }) {
  const name = `«${user.fullName || user.email}»`
  switch (action) {
    case 'makeAdmin':
      return `${name} ni admin qilasizmi? U admin panelga kira oladi.`
    case 'removeAdmin':
      return `${name} adminlik huquqidan mahrum qilinsinmi?`
    case 'block':
      return `${name} bloklansinmi? U saytga kira olmaydi.`
    default:
      return `${name} blokdan chiqarilsinmi?`
  }
}
