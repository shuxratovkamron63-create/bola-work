import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { Field, FormError, SubmitButton } from '../auth/formParts'
import CabinetModal from './CabinetModal'

// «Сменить пароль»: Figma'da sarlavha «Профиль пользователя», ostida «Длина пароля не менее 6 символов»
export default function ChangePasswordWindow({ onClose }) {
  const { changePassword } = useAuth()
  const [form, setForm] = useState({ oldPassword: '', newPassword: '', confirm: '' })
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
    if (form.newPassword.length < 6) {
      setError('Пароль должен быть не короче 6 символов')
      return
    }
    if (form.newPassword !== form.confirm) {
      setError('Пароли не совпадают')
      return
    }
    setLoading(true)
    try {
      await changePassword(form.oldPassword, form.newPassword)
      setForm({ oldPassword: '', newPassword: '', confirm: '' })
      setSaved(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <CabinetModal title="Профиль пользователя" onClose={onClose}>
      <p className="mb-5 text-center text-sm text-[#33394f]">Длина пароля не менее 6 символов</p>
      <form onSubmit={handleSubmit} className="mx-auto flex max-w-sm flex-col gap-4">
        <Field
          label="Текущий пароль"
          required
          type="password"
          autoComplete="current-password"
          value={form.oldPassword}
          onChange={set('oldPassword')}
        />
        <Field
          label="Новый пароль"
          required
          type="password"
          autoComplete="new-password"
          minLength={6}
          value={form.newPassword}
          onChange={set('newPassword')}
        />
        <Field
          label="Подтверждение пароля"
          required
          type="password"
          autoComplete="new-password"
          value={form.confirm}
          onChange={set('confirm')}
        />
        <FormError message={error} />
        {saved && (
          <p role="status" className="rounded-md bg-green-50 px-3 py-2 text-sm text-green-700">
            Пароль изменён
          </p>
        )}
        <div className="flex justify-center">
          <SubmitButton loading={loading}>Сохранить изменения</SubmitButton>
        </div>
      </form>
    </CabinetModal>
  )
}
