import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { Checkbox, Field, FormError, SubmitButton } from './formParts'

// «Вход» oynasining ichi. Modal ramkasini Kamronbek beradi: <Modal><LoginForm .../></Modal>
//   onSuccess — muvaffaqiyatli kirgandan keyin (oynani yopish uchun)
//   onSwitchToRegister — «Нет аккаунта?» bosilganda «Регистрация» oynasini ochish uchun
export default function LoginForm({ onSuccess, onSwitchToRegister }) {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const user = await login(email, password, remember)
      onSuccess?.(user)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <h2 className="text-center text-3xl font-bold text-[#33394f]">Вход</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Логин"
          required
          type="email"
          name="email"
          autoComplete="email"
          placeholder="ivanov@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Field
          label="Пароль"
          required
          type="password"
          name="password"
          autoComplete="current-password"
          placeholder="******"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <Checkbox checked={remember} onChange={(e) => setRemember(e.target.checked)}>
        Запомнить меня
      </Checkbox>

      <FormError message={error} />

      <div className="flex flex-wrap items-center gap-6">
        <SubmitButton loading={loading}>Войти</SubmitButton>
        <button
          type="button"
          onClick={onSwitchToRegister}
          className="text-sm text-[#33394f] underline"
        >
          Нет аккаунта?
        </button>
      </div>
    </form>
  )
}
