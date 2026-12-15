import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { Checkbox, Field, FormError, SubmitButton } from './formParts'

// «Регистрация» oynasining ichi (Figma: E-mail, Телефон, ФИО, Пароль, Подтверждение, rozilik).
// Kapcha topshiriqda yo'q — Kamronbekdan so'raymiz, hozircha qo'shilmagan.
//   onSuccess — ro'yxatdan o'tib, avtomatik kirgandan keyin
//   onSwitchToLogin — «Есть аккаунт?» bosilganda «Вход» oynasini ochish uchun
export default function RegisterForm({ onSuccess, onSwitchToLogin }) {
  const { register } = useAuth()
  const [form, setForm] = useState({
    email: '',
    phone: '',
    fullName: '',
    password: '',
    passwordConfirm: '',
  })
  const [agree, setAgree] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    // Tekshiruvlar tartibi: avval o'zimiz biladigan xatolar, keyin bazaga murojaat
    if (form.password.length < 6) {
      setError('Пароль должен быть не короче 6 символов')
      return
    }
    if (form.password !== form.passwordConfirm) {
      setError('Пароли не совпадают')
      return
    }
    if (!agree) {
      setError('Необходимо согласие на обработку персональных данных')
      return
    }
    setLoading(true)
    try {
      const user = await register({
        email: form.email,
        password: form.password,
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
      })
      onSuccess?.(user)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <h2 className="text-center text-3xl font-bold text-[#33394f]">Регистрация</h2>
      <p className="text-sm text-[#33394f99]">
        Зарегистрируйтесь, чтобы использовать все возможности личного кабинета: отслеживание
        заказов, настройку подписки и другие. Мы никогда и ни при каких условиях не разглашаем
        личные данные клиентов.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="E-mail"
          required
          type="email"
          autoComplete="email"
          placeholder="ivanov@gmail.com"
          value={form.email}
          onChange={set('email')}
        />
        <Field
          label="Телефон"
          type="tel"
          autoComplete="tel"
          placeholder="+7 (xxx) xxx-xx-xx"
          value={form.phone}
          onChange={set('phone')}
        />
        <Field
          label="Фамилия Имя Отчество"
          required
          className="sm:col-span-2"
          autoComplete="name"
          placeholder="Иванов Иван Иванович"
          value={form.fullName}
          onChange={set('fullName')}
        />
        <Field
          label="Пароль"
          required
          type="password"
          autoComplete="new-password"
          placeholder="******"
          minLength={6}
          value={form.password}
          onChange={set('password')}
        />
        <Field
          label="Подтверждение пароля"
          required
          type="password"
          autoComplete="new-password"
          placeholder="******"
          value={form.passwordConfirm}
          onChange={set('passwordConfirm')}
        />
      </div>

      <Checkbox checked={agree} onChange={(e) => setAgree(e.target.checked)}>
        Я согласен на обработку персональных данных
      </Checkbox>

      <FormError message={error} />

      <div className="flex flex-wrap items-center gap-6">
        <SubmitButton loading={loading}>Зарегистрироваться</SubmitButton>
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="text-sm text-[#33394f] underline"
        >
          Есть аккаунт?
        </button>
      </div>
    </form>
  )
}
