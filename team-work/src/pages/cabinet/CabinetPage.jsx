import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import currentOrdersImg from '../../assets/cabinet/current-orders.jpg'
import orderHistoryImg from '../../assets/cabinet/order-history.jpg'
import personalDataImg from '../../assets/cabinet/personal-data.jpg'
import changePasswordImg from '../../assets/cabinet/change-password.jpg'
import orderProfileImg from '../../assets/cabinet/order-profile.jpg'
import subscriptionsImg from '../../assets/cabinet/subscriptions.jpg'
import ChangePasswordWindow from './ChangePasswordWindow'
import CurrentOrdersWindow from './CurrentOrdersWindow'
import OrderHistoryWindow from './OrderHistoryWindow'
import OrderProfilesWindow from './OrderProfilesWindow'
import PersonalDataWindow from './PersonalDataWindow'
import SubscriptionsWindow from './SubscriptionsWindow'

// Plitkalar tartibi Figma'dagidek: kompyuterda 20 ustunli tarmoq — birinchi qatorda 2 ta katta (12+8),
// ikkinchisida 4 ta (5+5+5+5); telefonda ustun-ustun
const TILES = [
  // flip — Figma'da shu rasmlar gorizontal aks ettirilgan (odam o'ng tomonda turadi)
  { key: 'current', title: 'Текущие заказы', img: currentOrdersImg, flip: true, big: true, span: 'lg:col-span-12' },
  { key: 'history', title: 'История заказов', img: orderHistoryImg, big: true, span: 'lg:col-span-8' },
  { key: 'personal', title: 'Личные данные', img: personalDataImg, span: 'lg:col-span-5' },
  { key: 'password', title: 'Сменить пароль', img: changePasswordImg, flip: true, span: 'lg:col-span-5' },
  { key: 'profiles', title: 'Профиль заказов', img: orderProfileImg, span: 'lg:col-span-5' },
  { key: 'subscriptions', title: 'Подписки', img: subscriptionsImg, flip: true, span: 'lg:col-span-5' },
]

// «Личный кабинет» sahifasi. Router tayyor bo'lgach /cabinet manziliga qo'yiladi.
//   onRequestLogin — kirmagan odam «Войти» bosganda «Вход» oynasini ochish uchun
//   onChangeUser   — obuna oynasidagi «Сменить пользователя» (chiqib, «Вход»ni ochish)
//   onRepeatOrder  — «Повторить заказ» (Muzaffarning savati bilan ulanadi)
export default function CabinetPage({ onRequestLogin, onChangeUser, onRepeatOrder }) {
  const { user, loading } = useAuth()
  const [active, setActive] = useState(null)
  const close = () => setActive(null)

  if (loading) {
    return <p className="px-4 py-16 text-center text-[#33394f]">Загрузка…</p>
  }

  // Kirmagan odam kabinetga kira olmaydi
  if (!user) {
    return (
      <div className="mx-auto max-w-[1520px] px-4 py-16 text-center">
        <h1 className="mb-4 text-3xl font-bold text-[#33394f] sm:text-4xl">Личный кабинет</h1>
        <p className="mb-6 text-[#33394f]">Войдите в аккаунт, чтобы открыть личный кабинет.</p>
        <button
          type="button"
          onClick={onRequestLogin}
          className="h-12 rounded-full bg-[#f7d05e] px-10 text-sm font-bold uppercase text-[#33394f] hover:brightness-95"
        >
          Войти
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1520px] px-4 py-8 sm:py-10">
      <h1 className="mb-8 text-2xl font-bold text-[#33394f] sm:text-4xl">Личный кабинет</h1>

      <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-20">
        {TILES.map((tile) => (
          <button
            key={tile.key}
            type="button"
            onClick={() => setActive(tile.key)}
            className={`group relative h-40 overflow-hidden rounded-[10px] bg-[#f4f4f4] text-left transition hover:shadow-lg sm:h-44 ${tile.span} ${
              tile.big ? 'lg:h-[338px]' : 'lg:h-[205px]'
            }`}
          >
            <span className={`absolute inset-0 ${tile.flip ? '-scale-x-100' : ''}`}>
              <img
                src={tile.img}
                alt=""
                loading="lazy"
                className="size-full object-cover transition group-hover:scale-105"
              />
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-0"
              style={{ backgroundImage: 'linear-gradient(60deg, #f4f4f4 28%, rgba(244,244,244,0) 120%)' }}
            />
            <span
              className={`absolute bottom-0 left-0 max-w-[60%] p-5 font-bold leading-tight text-[#33394f] sm:p-7 ${
                tile.big ? 'text-2xl sm:text-3xl lg:text-[40px]' : 'text-2xl lg:text-[28px]'
              }`}
            >
              {tile.title}
            </span>
          </button>
        ))}
      </div>

      {active === 'current' && <CurrentOrdersWindow onClose={close} onRepeatOrder={onRepeatOrder} />}
      {active === 'history' && <OrderHistoryWindow onClose={close} onRepeatOrder={onRepeatOrder} />}
      {active === 'personal' && <PersonalDataWindow onClose={close} />}
      {active === 'password' && <ChangePasswordWindow onClose={close} />}
      {active === 'profiles' && <OrderProfilesWindow onClose={close} />}
      {active === 'subscriptions' && <SubscriptionsWindow onClose={close} onChangeUser={onChangeUser} />}
    </div>
  )
}
