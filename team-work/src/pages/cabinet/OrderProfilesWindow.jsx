import { useCallback, useEffect, useRef, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { createProfile, deleteProfile, getProfilesByUser, updateProfile } from '../../api/profiles'
import { Field, FormError } from '../auth/formParts'
import CabinetModal from './CabinetModal'

const EMPTY = {
  name: '',
  fullName: '',
  email: '',
  phone: '',
  zip: '',
  location: '',
  city: '',
  address: '',
}

const formatDate = (iso) => (iso ? new Date(iso).toLocaleString('ru-RU') : '')

const errText = (err) => err.message

// «Профиль заказов» → «Профили пользователей» (ro'yxat) va «Редактировать» (tahrirlash/qo'shish)
export default function OrderProfilesWindow({ onClose }) {
  const { user } = useAuth()
  const [profiles, setProfiles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [open, setOpen] = useState(true)
  // null — ro'yxat; { id?, ...maydonlar } — tahrirlash oynasi
  const [editing, setEditing] = useState(null)

  const load = useCallback(async () => {
    try {
      setProfiles(await getProfilesByUser(user.id))
      setError('')
    } catch (err) {
      setError(errText(err))
    } finally {
      setLoading(false)
    }
  }, [user.id])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load()
  }, [load])

  async function handleDelete(profile) {
    if (!window.confirm(`Удалить профиль «${profile.name}»?`)) return
    try {
      await deleteProfile(profile.id)
      setProfiles((list) => list.filter((p) => p.id !== profile.id))
    } catch (err) {
      setError(errText(err))
    }
  }

  if (editing) {
    return (
      <ProfileEditForm
        profile={editing}
        defaults={{ fullName: user.fullName ?? '', email: user.email ?? '', phone: user.phone ?? '' }}
        userId={user.id}
        onClose={onClose}
        onBack={() => {
          setEditing(null)
          load()
        }}
        onSaved={(saved) => setEditing(saved)}
      />
    )
  }

  return (
    <CabinetModal title="Профили пользователей" wide onClose={onClose}>
      <div className="rounded-lg bg-[#f4f4f4] p-4 sm:p-8">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="flex items-center gap-3 text-left text-xl font-bold text-[#33394f]"
        >
          <span className={`inline-block transition ${open ? '' : '-rotate-90'}`}>⌄</span>
          Профиль: {profiles.length}
        </button>

        {open && (
          <div className="mt-4 overflow-x-auto">
            {loading ? (
              <p className="text-sm text-[#33394f]">Загрузка…</p>
            ) : profiles.length === 0 ? (
              <p className="text-sm text-[#33394f99]">У вас пока нет профилей заказов.</p>
            ) : (
              <table className="w-full text-left text-sm text-[#33394f] sm:min-w-[600px]">
                <thead className="text-xs text-[#33394f99]">
                  <tr className="border-b border-[#33394f33]">
                    <th className="hidden py-2 pr-3 font-normal sm:table-cell">Код:</th>
                    <th className="hidden py-2 pr-3 font-normal sm:table-cell">Дата обновления:</th>
                    <th className="py-2 pr-3 font-normal">Название:</th>
                    <th className="hidden py-2 pr-3 font-normal sm:table-cell">Тип плательщика:</th>
                    <th className="py-2 font-normal">Действия:</th>
                  </tr>
                </thead>
                <tbody>
                  {profiles.map((p, i) => (
                    <tr key={p.id} className="border-b border-[#33394f1a]">
                      <td className="hidden py-2 pr-3 sm:table-cell">{i + 1}</td>
                      <td className="hidden py-2 pr-3 sm:table-cell">{formatDate(p.updatedAt)}</td>
                      <td className="py-2 pr-3">{p.name}</td>
                      <td className="hidden py-2 pr-3 sm:table-cell">{p.type}</td>
                      <td className="py-2">
                        <button type="button" onClick={() => setEditing(p)} className="underline">
                          Изменить
                        </button>
                        <button
                          type="button"
                          aria-label={`Удалить профиль ${p.name}`}
                          onClick={() => handleDelete(p)}
                          className="ml-3 text-lg leading-none hover:text-red-500"
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
        <FormError message={error} />
      </div>

      <div className="mt-5 flex justify-center">
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY, fullName: user.fullName ?? '', email: user.email ?? '', phone: user.phone ?? '' })}
          className="h-12 rounded-full bg-[#f7d05e] px-8 text-sm font-bold uppercase text-[#33394f] hover:brightness-95"
        >
          Добавить профиль
        </button>
      </div>
    </CabinetModal>
  )
}

function ProfileEditForm({ profile, userId, onClose, onBack, onSaved }) {
  const formRef = useRef(null)
  const [form, setForm] = useState(() => ({ ...EMPTY, ...profile }))
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(false)
  const set = (key) => (e) => {
    setSaved(false)
    setForm((f) => ({ ...f, [key]: e.target.value }))
  }

  // goBack=true — «Сохранить» (ro'yxatga qaytadi), false — «Применить» (shu yerda qoladi)
  async function save(goBack) {
    setError('')
    setLoading(true)
    try {
      // id forma holatidan emas, `profile` dan olinadi: «Применить» dan keyin u yangilanadi,
      // shunda keyingi bosish yangisini yaratmay, shuni o'zgartiradi
      const { id: _id, userId: _u, updatedAt: _d, ...data } = form
      const result = profile.id ? await updateProfile(profile.id, data) : await createProfile(userId, data)
      if (goBack) onBack()
      else {
        setSaved(true)
        onSaved(result)
      }
    } catch (err) {
      setError(errText(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <CabinetModal title="Редактировать" wide onClose={onClose}>
      <form
        ref={formRef}
        onSubmit={(e) => {
          e.preventDefault()
          save(true)
        }}
        className="flex flex-col gap-5"
      >
        <section className="rounded-lg bg-[#f4f4f4] p-4 sm:p-8">
          <h3 className="text-xl font-bold text-[#33394f]">Профиль: {profile.id ? profile.name || '' : 'новый'}</h3>
          <p className="mb-4 text-xs text-[#33394f99]">Тип плательщика: {form.type ?? 'Физическое лицо'}</p>
          <div className="grid max-w-md gap-4">
            <Field label="Название" required value={form.name} onChange={set('name')} />
            <Field label="Ф.И.О." required value={form.fullName} onChange={set('fullName')} />
            <Field label="E-Mail" required type="email" value={form.email} onChange={set('email')} />
            <Field label="Телефон" required type="tel" value={form.phone} onChange={set('phone')} />
          </div>
        </section>

        <section className="rounded-lg bg-[#f4f4f4] p-4 sm:p-8">
          <h3 className="mb-4 text-xl font-bold text-[#33394f]">Данные для доставки</h3>
          <div className="grid max-w-md gap-4">
            <Field label="Индекс" required value={form.zip} onChange={set('zip')} />
            <Field label="Местоположение" required value={form.location} onChange={set('location')} />
            <Field label="Город" required value={form.city} onChange={set('city')} />
            <Field label="Адрес доставки" required value={form.address} onChange={set('address')} />
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={loading}
              className="h-12 rounded-full bg-[#f7d05e] px-8 text-sm font-bold uppercase text-[#33394f] hover:brightness-95 disabled:opacity-60"
            >
              Сохранить
            </button>
            <button
              type="button"
              disabled={loading}
              // «Применить» ham majburiy maydonlarni brauzer tekshiruvidan o'tkazadi
              onClick={() => formRef.current.reportValidity() && save(false)}
              className="h-12 rounded-full bg-[#33394f] px-8 text-sm font-bold uppercase text-white hover:opacity-90 disabled:opacity-60"
            >
              Применить
            </button>
            <button type="button" onClick={onBack} className="text-sm text-[#33394f] underline">
              Отмена
            </button>
          </div>
          <div className="mt-4">
            <FormError message={error} />
            {saved && (
              <p role="status" className="rounded-md bg-green-50 px-3 py-2 text-sm text-green-700">
                Изменения применены
              </p>
            )}
          </div>
        </section>
      </form>
    </CabinetModal>
  )
}
