import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { Field, FormError, SubmitButton } from '../auth/formParts'
import CabinetModal from './CabinetModal'

// «Личные данные» → «Профиль пользователя»: ФИО, e-mail, телефон. O'zgarsa — bazadagi `users` ham o'zgaradi.
export default function PersonalDataWindow({ onClose }) {
  const { user, updateProfile } = useAuth()
  const [form, setForm] = useState({
    fullName: user.fullName ?? '',
    email: user.email ?? '',
    phone: user.phone ?? '',
  })
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(false)

  const set = (key) => (e) => {
    setSaved(false)
    setForm((f) => ({ ...f, [key]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSaved(false)
    setLoading(true)
    try {
      await updateProfile({
        fullName: form.fullName.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
      })
      setSaved(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <CabinetModal title="Профиль пользователя" onClose={onClose}>
      <form onSubmit={handleSubmit} className="mx-auto flex max-w-sm flex-col gap-4">
        <Field
          label="Фамилия Имя Отчество"
          required
          autoComplete="name"
          value={form.fullName}
          onChange={set('fullName')}
        />
        <Field
          label="E-mail"
          required
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={set('email')}
        />
        <Field
          label="Телефон"
          required
          type="tel"
          autoComplete="tel"
          placeholder="+7 (xxx) xxx-xx-xx"
          value={form.phone}
          onChange={set('phone')}
        />
        <FormError message={error} />
        {saved && (
          <p role="status" className="rounded-md bg-green-50 px-3 py-2 text-sm text-green-700">
            Изменения сохранены
          </p>
        )}
        <div className="flex justify-center">
          <SubmitButton loading={loading}>Сохранить изменения</SubmitButton>
        </div>
      </form>
    </CabinetModal>
  )
}
