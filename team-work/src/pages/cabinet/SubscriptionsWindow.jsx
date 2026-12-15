import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { getSubscriberByEmail, saveSubscription } from '../../api/subscribers'
import { Checkbox, Field, FormError, SubmitButton } from '../auth/formParts'
import CabinetModal from './CabinetModal'

// «Подписки» → «Ваши подписки». Natija bazadagi `subscribers` jadvaliga yoziladi (email bo'yicha, takrorlanmaydi).
//   onChangeUser — «Сменить пользователя» bosilganda (odatda chiqib, «Вход» oynasini ochish)
export default function SubscriptionsWindow({ onClose, onChangeUser }) {
  const { user, logout } = useAuth()
  const [name, setName] = useState(user.fullName ?? '')
  const [email, setEmail] = useState(user.email ?? '')
  const [formats, setFormats] = useState({ text: true, html: true })
  const [news, setNews] = useState(true)
  const [agree, setAgree] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [loading, setLoading] = useState(false)

  // Oldin obuna bo'lgan bo'lsa — saqlangan tanlovlarni ko'rsatamiz
  useEffect(() => {
    let cancelled = false
    getSubscriberByEmail(user.email)
      .then((sub) => {
        if (cancelled || !sub) return
        if (sub.format) setFormats({ text: sub.format.includes('text'), html: sub.format.includes('html') })
        if (sub.rubrics) setNews(sub.rubrics.includes('news'))
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [user.email])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setDone(false)
    if (!formats.text && !formats.html) {
      setError('Выберите предпочтительный формат')
      return
    }
    if (!news) {
      setError('Выберите хотя бы одну рубрику подписки')
      return
    }
    if (!agree) {
      setError('Необходимо согласие на обработку персональных данных')
      return
    }
    setLoading(true)
    try {
      await saveSubscription({
        email,
        name: name.trim(),
        userId: user.id,
        format: [formats.text && 'text', formats.html && 'html'].filter(Boolean),
        rubrics: ['news'],
      })
      setDone(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function handleChangeUser() {
    logout()
    onChangeUser?.()
    onClose()
  }

  return (
    <CabinetModal title="Ваши подписки" onClose={onClose}>
      <p className="mb-5 text-center text-sm text-[#33394f]">
        Адрес подписки будет принадлежать пользователю: <b>{user.fullName || user.email}</b>
      </p>
      <form onSubmit={handleSubmit} className="mx-auto flex max-w-md flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Ваше имя" value={name} onChange={(e) => setName(e.target.value)} />
          <Field
            label="Почта"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <p className="text-xs text-[#33394f]">
          После добавления или изменения адреса подписки вам будет выслан код подтверждения.
          Подписка будет не активной до ввода кода подтверждения.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-sm text-[#33394f99]">Предпочтительный формат</legend>
            <Checkbox
              checked={formats.text}
              onChange={(e) => setFormats((f) => ({ ...f, text: e.target.checked }))}
            >
              Текст
            </Checkbox>
            <Checkbox
              checked={formats.html}
              onChange={(e) => setFormats((f) => ({ ...f, html: e.target.checked }))}
            >
              HTML
            </Checkbox>
          </fieldset>
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-sm text-[#33394f99]">Рубрики подписки *</legend>
            <Checkbox checked={news} onChange={(e) => setNews(e.target.checked)}>
              Новости магазина
            </Checkbox>
          </fieldset>
        </div>

        <FormError message={error} />
        {done && (
          <p role="status" className="rounded-md bg-green-50 px-3 py-2 text-sm text-green-700">
            Подписка оформлена
          </p>
        )}

        <div className="flex flex-wrap items-center gap-6">
          <SubmitButton loading={loading}>Подписаться</SubmitButton>
          <button type="button" onClick={handleChangeUser} className="text-sm text-[#33394f] underline">
            Сменить пользователя
          </button>
        </div>
        <Checkbox checked={agree} onChange={(e) => setAgree(e.target.checked)}>
          Я согласен на обработку персональных данных
        </Checkbox>
      </form>
    </CabinetModal>
  )
}
