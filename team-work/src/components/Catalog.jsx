import React, { useState, useEffect } from 'react'

// ---------- icons ----------
const PinIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 21s-7-6.5-7-12a7 7 0 1 1 14 0c0 5.5-7 12-7 12z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
)
const PhoneIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.8.3 1.7.6 2.6.7a2 2 0 0 1 1.7 2z" />
  </svg>
)
const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.3-4.3" />
  </svg>
)
const HeartIcon = ({ filled }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
  </svg>
)
const BagIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
)
const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)
const ClockIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
)
const StarIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="12 2 15.1 8.2 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.2 12 2" />
  </svg>
)
const TagIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z" />
    <line x1="7" y1="7" x2="7.01" y2="7" />
  </svg>
)

// ---------- data ----------
const menuGroups = [
  { name: 'Комбинезоны и пледы', items: ['Боди', 'Песочники', 'Пинетки', 'Комбинезоны из футера', 'Демисезонные комбинезоны', 'Комбинезоны-трансформеры', 'Головные уборы', 'Носочки', 'Нагрудники', 'Изделия из муслина'] },
  { name: 'Пеленки', items: ['Пеленки-коконы', 'Пеленки-конверты', 'Пледы', 'Пелёнки из футера'] },
  { name: 'Аксессуары', items: ['Соски', 'Пустышки', 'Бутылочки', 'Слюнявчики', 'Подарочные наборы'] },
  { name: 'Готовые подборки', items: ['Подборка №106', 'Подборка №190', 'Комплекты на выписку', 'Комплекты на крестины'] },
]

const categories = [
  { id: 'accessories', title: 'Аксессуары', img: '/images/accessories.jpg', sub: ['Соски', 'Пустышки', 'Бутылочки', 'Слюнявчики'] },
  { id: 'overalls', title: 'Комбинезоны и пледы', img: '/images/overalls.jpg', sub: [] },
  { id: 'clothes', title: 'Одежда', img: '/images/clothes.jpg', sub: ['Боди', 'Песочники', 'Комбинезоны'] },
  { id: 'diapers', title: 'Пеленки', img: '/images/diapers.jpg', sub: ['Пеленки-коконы', 'Пледы'] },
  { id: 'sets', title: 'Готовые подборки', img: '/images/sets.jpg', sub: ['Подборка №106', 'Подборка №190'] },
]

const featured = [
  { id: 'f1', img: '/images/p_pink.jpg', title: 'Подборка №106', price: '1 221 ₽', tags: ['sets', 'Подборка №106'] },
  { id: 'f2', img: '/images/p_blue.jpg', title: 'Подборка №106', price: '1 221 ₽', tags: ['sets', 'Подборка №106'] },
  { id: 'f3', img: '/images/p_romper.jpg', title: 'Подборка №106', price: '1 221 ₽', tags: ['sets', 'Подборка №106'] },
  { id: 'f4', img: '/images/p_set.jpg', title: 'Подборка №106', price: '1 221 ₽', tags: ['sets', 'Подборка №106'] },
  { id: 'f5', img: '/images/p_beige.jpg', title: 'Подборка №106', price: '1 221 ₽', tags: ['sets', 'Подборка №106'] },
]

const recent = [
  { id: 'r1', img: '/images/p_pink.jpg', title: "Боди без рукавов (футер, 100% хлопок) р. 24м/р. 3м", price: '340 ₽', badge: { text: 'S - В НАЛИЧИИ', color: 'green' }, stockText: 'ОСТАЛОСЬ 1 ШТУКА', tags: ['clothes', 'Боди'] },
  { id: 'r2', img: '/images/p_blue.jpg', title: "Боди без рукавов (футер, 100% хлопок) р. 24м/р. 3м", price: '340 ₽', badge: { text: 'S - В НАЛИЧИИ', color: 'green' }, stockText: 'ОСТАЛОСЬ 3 ШТУКИ', tags: ['clothes', 'Боди'] },
  { id: 'r3', img: '/images/p_romper.jpg', title: "Боди без рукавов (футер, 100% хлопок) р. 24м/р. 3м", price: '340 ₽', badge: { text: 'S - В НАЛИЧИИ', color: 'green' }, stockText: 'ОСТАЛОСЬ 1 ШТУКА', tags: ['clothes', 'Песочники'] },
  { id: 'r4', img: '/images/p_set.jpg', title: "Боди без рукавов (футер, 100% хлопок) р. 24м/р. 3м", price: '340 ₽', badge: { text: 'S - РАСПРОДАЖА', color: 'red' }, stockText: 'ОСТАЛОСЬ 1 ШТУКА', tags: ['sets', 'Подборка №106'] },
  { id: 'r5', img: '/images/p_beige.jpg', title: "Боди без рукавов (футер, 100% хлопок) р. 24м/р. 3м", price: '340 ₽', badge: { text: 'S - В НАЛИЧИИ', color: 'blue' }, stockText: 'ОСТАЛОСЬ 1 ШТУКА', tags: ['clothes', 'Боди'] },
  { id: 'r6', img: '/images/p_romper.jpg', title: "Боди без рукавов (футер, 100% хлопок) р. 24м/р. 3м", price: '340 ₽', badge: { text: 'S - В НАЛИЧИИ', color: 'green' }, stockText: 'ОСТАЛОСЬ 1 ШТУКА', tags: ['clothes', 'Песочники'] },
]

const badgeBg = (c) => (c === 'green' ? 'bg-green-500' : c === 'red' ? 'bg-red-500' : 'bg-blue-500')

// ---------- component ----------
const Catalog = () => {
  const [search, setSearch] = useState('')
  const [searchMsg, setSearchMsg] = useState(null)
  const [openMenu, setOpenMenu] = useState(null)
  const [activeMenuGroup, setActiveMenuGroup] = useState('Комбинезоны и пледы')
  const [selectedSub, setSelectedSub] = useState(null)
  const [favorites, setFavorites] = useState(new Set())
  const [cart, setCart] = useState({})
  const [email, setEmail] = useState('')
  const [emailStatus, setEmailStatus] = useState(null)

  const go = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  useEffect(() => {
    const close = (e) => {
      if (!e.target.closest('[data-menu]')) setOpenMenu(null)
    }
    document.addEventListener('mousedown', close)
    const esc = (e) => { if (e.key === 'Escape') setOpenMenu(null) }
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc) }
  }, [])

  const toggleFav = (id) => {
    setFavorites((prev) => {
      const n = new Set(prev)
      if (n.has(id)) n.delete(id); else n.add(id)
      return n
    })
  }

  const addToCart = (id) => setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }))

  const filterList = (list) => {
    const q = search.trim().toLowerCase()
    return list.filter((p) => {
      const matchQ = !q || p.title.toLowerCase().includes(q)
      const matchCat = !selectedSub || (p.tags || []).includes(selectedSub)
      return matchQ && matchCat
    })
  }

  const handleSearch = (e) => {
    e.preventDefault()
    const count = filterList(featured).length + filterList(recent).length
    setSearchMsg(count > 0 ? `Найдено товаров: ${count}` : 'Ничего не найдено')
    go('catalog')
  }

  const handleSub = (e) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setEmailStatus('error'); return }
    setEmailStatus('success')
    setEmail('')
  }

  const favCount = favorites.size
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0)

  const toggleMenu = (id) => setOpenMenu((prev) => (prev === id ? null : id))

  const selectSub = (name) => {
    setSelectedSub(name)
    setOpenMenu(null)
    go('products')
  }

  const simpleMenu = (items) => (
    <div className="absolute left-0 top-full mt-2 z-30 bg-white border border-neutral-200 shadow-lg rounded-md w-56 py-2">
      {items.map((s) => (
        <button key={s} onClick={() => selectSub(s)} className={`block w-full text-left px-4 py-2 text-sm ${selectedSub === s ? 'bg-[#F5D25B] font-semibold' : 'hover:bg-neutral-100'}`}>{s}</button>
      ))}
    </div>
  )

  return (
    <div className="min-h-screen bg-white text-neutral-800">
      {/* top bar */}
      <div className="bg-neutral-800 text-neutral-200 text-xs">
        <div className="max-w-[1200px] mx-auto px-4 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1"><PinIcon /> г. Москва, Электролитный проезд, 3с3 б</span>
            <span className="flex items-center gap-1"><PhoneIcon /> +7 916 361-30-00</span>
          </div>
          <nav className="hidden md:flex items-center gap-4">
            {['Каталог', 'Главная', 'Как купить', 'Доставка', 'О компании', 'Мы в Instagram', 'Акции'].map((l) => (
              <a key={l} href="#" className="hover:text-white">{l}</a>
            ))}
          </nav>
        </div>
      </div>

      {/* header */}
      <header className="sticky top-0 z-30 bg-white border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-4 py-4 flex items-center gap-4">
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">L</div>
            <span className="font-extrabold text-xl tracking-wide">LALA STORE</span>
          </div>
          <form onSubmit={handleSearch} className="flex-1 flex items-center max-w-[520px]">
            <div className="flex items-center flex-1 border border-neutral-300 rounded-l-full px-4 py-2 bg-neutral-100">
              <SearchIcon />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Начните поиск" className="bg-transparent outline-none flex-1 ml-2 text-sm" />
            </div>
            <button className="bg-[#F5D25B] text-neutral-800 font-bold text-sm px-5 py-2 rounded-r-full hover:brightness-95">НАЙТИ</button>
          </form>
          <div className="flex items-center gap-4 text-xs text-neutral-600">
            <button onClick={() => go('favorites')} className="flex flex-col items-center relative">
              <HeartIcon filled={false} />
              <span>Избранное</span>
              {favCount > 0 && <span className="absolute -top-1 right-2 bg-red-500 text-white rounded-full text-[10px] w-4 h-4 flex items-center justify-center">{favCount}</span>}
            </button>
            <button onClick={() => go('cart')} className="flex flex-col items-center relative">
              <BagIcon />
              <span>Корзина</span>
              {cartCount > 0 && <span className="absolute -top-1 right-2 bg-red-500 text-white rounded-full text-[10px] w-4 h-4 flex items-center justify-center">{cartCount}</span>}
            </button>
            <button className="flex flex-col items-center">
              <UserIcon />
              <span>Вход</span>
            </button>
          </div>
        </div>
        <nav className="max-w-[1200px] mx-auto px-4 pb-3 flex items-center gap-6 text-sm text-neutral-700 overflow-x-auto">
          {['Каталог', 'Главная', 'Как купить', 'Доставка', 'О компании', 'Мы в Instagram', 'Акции'].map((l, i) => (
            <a key={l} href={i === 0 ? '#catalog' : '#'} className="hover:text-neutral-900 whitespace-nowrap">{l}</a>
          ))}
        </nav>
      </header>

      {/* hero */}
      <section className="max-w-[1200px] mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1 rounded-xl overflow-hidden min-h-[260px] lg:min-h-[320px]">
            <img src="/images/hero.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
            <div className="relative p-8 max-w-[55%]">
              <h2 className="text-2xl lg:text-3xl font-extrabold text-neutral-800 leading-tight">Большая зимняя распродажа от Leokid</h2>
              <p className="mt-3 text-sm text-neutral-600">Конверт Leokid Classic подходит для использования в любых колясках, автокреслах и санках. Для прогулок осенью, зимой, весной и даже прохладным летом.</p>
              <button onClick={() => go('catalog')} className="mt-5 bg-[#F5D25B] text-neutral-800 font-bold text-sm px-5 py-2 rounded-full">СМОТРЕТЬ</button>
            </div>
          </div>
          <div className="lg:w-[260px] bg-neutral-100 rounded-xl p-4 flex flex-col">
            <img src="/images/promo.jpg" alt="" className="w-full h-36 object-cover rounded-lg" />
            <div className="mt-3 text-center">
              <div className="text-xs text-neutral-500">Подборка №190</div>
              <div className="text-lg font-bold text-neutral-800 mt-1">1 816 ₽</div>
              <button onClick={() => go('catalog')} className="mt-2 w-full bg-[#F5D25B] text-neutral-800 font-bold text-sm py-2 rounded-full">ЕЩЁ</button>
            </div>
          </div>
        </div>
      </section>

      {/* catalog */}
      <section id="catalog" className="max-w-[1200px] mx-auto px-4 py-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-px bg-neutral-300" />
          <h2 className="text-xl font-bold text-neutral-800">Каталог</h2>
          <div className="flex-1 h-px bg-neutral-300" />
        </div>
        {searchMsg && <div className="mb-3 text-sm text-neutral-600">{searchMsg}{selectedSub && ` · фильтр: ${selectedSub}`}</div>}
        {selectedSub && <button onClick={() => setSelectedSub(null)} className="mb-4 text-sm text-blue-600 hover:underline">Сбросить фильтр: {selectedSub} ✕</button>}
        <div data-menu className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[250px_250px] gap-4">
          {/* accessories tall */}
          <div data-menu className="relative min-h-[280px] lg:min-h-0 lg:col-span-3 lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <button type="button" onClick={() => toggleMenu('accessories')} className="block w-full h-full">
              <img src="/images/accessories.jpg" alt="" className="w-full h-full object-cover rounded-md" />
              <div className="absolute bottom-0 left-0 right-0 bg-[#F5D25B] text-neutral-800 text-xs font-bold py-2 px-3 flex items-center justify-between uppercase">
                <span>Аксессуары</span><span>▾</span>
              </div>
            </button>
            {openMenu === 'accessories' && simpleMenu(categories.find((c) => c.id === 'accessories').sub)}
          </div>
          {/* overalls wide top */}
          <div data-menu className="relative min-h-[280px] lg:min-h-0 lg:col-span-6 lg:col-start-4 lg:row-start-1">
            <button type="button" onClick={() => toggleMenu('overalls')} className="block w-full h-full">
              <img src="/images/overalls.jpg" alt="" className="w-full h-full object-cover rounded-md" />
              <div className="absolute bottom-0 left-0 right-0 bg-[#F5D25B] text-neutral-800 text-xs font-bold py-2 px-3 flex items-center justify-between uppercase">
                <span>Комбинезоны и пледы</span><span>▾</span>
              </div>
            </button>
            {openMenu === 'overalls' && (
              <div className="absolute left-0 top-full mt-2 z-30 bg-white border border-neutral-200 shadow-xl rounded-md w-[420px] max-w-[90vw] flex">
                <div className="w-1/2 border-r border-neutral-200 py-2">
                  {menuGroups.map((g) => (
                    <button key={g.name} onMouseEnter={() => setActiveMenuGroup(g.name)} onClick={() => selectSub(g.name)} className={`block w-full text-left px-4 py-2 text-sm ${activeMenuGroup === g.name ? 'bg-[#F5D25B] font-semibold' : 'hover:bg-neutral-100'}`}>{g.name}</button>
                  ))}
                </div>
                <div className="w-1/2 py-2 max-h-72 overflow-auto">
                  {(menuGroups.find((g) => g.name === activeMenuGroup)?.items || []).map((item) => (
                    <button key={item} onClick={() => selectSub(item)} className={`block w-full text-left px-4 py-2 text-sm ${selectedSub === item ? 'bg-[#F5D25B] font-semibold' : 'hover:bg-neutral-100'}`}>{item}</button>
                  ))}
                </div>
              </div>
            )}
          </div>
          {/* clothes */}
          <div data-menu className="relative min-h-[280px] lg:min-h-0 lg:col-span-3 lg:col-start-4 lg:row-start-2">
            <button type="button" onClick={() => toggleMenu('clothes')} className="block w-full h-full">
              <img src="/images/clothes.jpg" alt="" className="w-full h-full object-cover rounded-md" />
              <div className="absolute bottom-0 left-0 right-0 bg-[#F5D25B] text-neutral-800 text-xs font-bold py-2 px-3 flex items-center justify-between uppercase">
                <span>Одежда</span><span>▾</span>
              </div>
            </button>
            {openMenu === 'clothes' && simpleMenu(categories.find((c) => c.id === 'clothes').sub)}
          </div>
          {/* diapers */}
          <div data-menu className="relative min-h-[280px] lg:min-h-0 lg:col-span-3 lg:col-start-7 lg:row-start-2">
            <button type="button" onClick={() => toggleMenu('diapers')} className="block w-full h-full">
              <img src="/images/diapers.jpg" alt="" className="w-full h-full object-cover rounded-md" />
              <div className="absolute bottom-0 left-0 right-0 bg-[#F5D25B] text-neutral-800 text-xs font-bold py-2 px-3 flex items-center justify-between uppercase">
                <span>Пеленки</span><span>▾</span>
              </div>
            </button>
            {openMenu === 'diapers' && simpleMenu(categories.find((c) => c.id === 'diapers').sub)}
          </div>
          {/* sets tall right */}
          <div data-menu className="relative min-h-[280px] lg:min-h-0 lg:col-span-3 lg:col-start-10 lg:row-span-2 lg:row-start-1">
            <button type="button" onClick={() => toggleMenu('sets')} className="block w-full h-full">
              <img src="/images/sets.jpg" alt="" className="w-full h-full object-cover rounded-md" />
              <div className="absolute bottom-0 left-0 right-0 bg-[#F5D25B] text-neutral-800 text-xs font-bold py-2 px-3 flex items-center justify-between uppercase">
                <span>Готовые подборки</span><span>▾</span>
              </div>
            </button>
            {openMenu === 'sets' && simpleMenu(categories.find((c) => c.id === 'sets').sub)}
          </div>
        </div>

        {/* featured products */}
        <div id="products" className="mt-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {filterList(featured).map((p) => (
              <div key={p.id} className="bg-white border border-neutral-200 rounded-md p-3 flex flex-col">
                <div className="relative">
                  <img src={p.img} alt={p.title} className="w-full aspect-square object-cover rounded" />
                  <button onClick={() => toggleFav(p.id)} className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/80 flex items-center justify-center text-neutral-600 hover:text-red-500">
                    <HeartIcon filled={favorites.has(p.id)} />
                  </button>
                </div>
                <div className="mt-2 text-xs text-neutral-700 line-clamp-2 min-h-[2.4em]">{p.title}</div>
                <div className="mt-1 font-bold text-neutral-800 text-sm">{p.price}</div>
                <button onClick={() => addToCart(p.id)} className="mt-2 bg-[#F5D25B] text-neutral-800 text-xs font-bold py-2 rounded-full hover:brightness-95">
                  {cart[p.id] ? 'В КОРЗИНЕ ✓' : 'В КОРЗИНУ'}
                </button>
              </div>
            ))}
          </div>
          {filterList(featured).length === 0 && <p className="text-center text-neutral-500 mt-4">Ничего не найдено</p>}
        </div>
      </section>

      {/* recently viewed */}
      <section id="recent" className="max-w-[1200px] mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-neutral-800">Ранее вы смотрели</h2>
          <a href="#" className="text-xs text-neutral-500 hover:underline">Все товары</a>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {filterList(recent).map((p) => (
            <div key={p.id} className="bg-white border border-neutral-200 rounded-md p-2 flex flex-col">
              <div className="relative">
                <img src={p.img} alt="" className="w-full aspect-square object-cover rounded" />
                {p.badge && <span className={`absolute top-2 left-2 text-[10px] font-bold text-white px-2 py-0.5 rounded ${badgeBg(p.badge.color)}`}>{p.badge.text}</span>}
              </div>
              <div className="mt-2 text-[11px] text-neutral-700 line-clamp-2 min-h-[2.2em]">{p.title}</div>
              <div className="mt-1 text-xs font-bold text-neutral-800">{p.price}</div>
              <button onClick={() => addToCart(p.id)} className="mt-2 bg-[#F5D25B] text-neutral-800 text-[11px] font-bold py-1.5 rounded-full">
                {cart[p.id] ? 'В КОРЗИНЕ ✓' : p.stockText}
              </button>
            </div>
          ))}
        </div>
        {filterList(recent).length === 0 && <p className="text-center text-neutral-500 mt-4">Ничего не найдено</p>}
      </section>

      {/* showroom */}
      <section id="showroom" className="bg-neutral-50 py-10">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-neutral-800">Адрес шоурума</h2>
            <a href="https://www.openstreetmap.org/?mlat=55.67&mlon=37.625#map=15/55.67/37.625" target="_blank" rel="noreferrer" className="text-sm text-neutral-500 hover:underline">Открыть в карте</a>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-neutral-200">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm">L</div>
                <span className="font-extrabold">LALA STORE</span>
              </div>
              <div className="space-y-3 text-sm text-neutral-700">
                <div><div className="text-xs text-neutral-400">Адрес шоурума</div><div>г. Москва, Электролитный проезд, 3с3 б</div></div>
                <div><div className="text-xs text-neutral-400">Метро</div><div>Нагорная</div></div>
                <div><div className="text-xs text-neutral-400">Режим работы</div><div>Вторник–суббота: 10:00–19:00</div></div>
                <div><div className="text-xs text-neutral-400">Выходной</div><div>Воскресенье, понедельник — выходной</div></div>
                <div><div className="text-xs text-neutral-400">Телефон</div><div>+7 916 361-30-00</div></div>
                <div><div className="text-xs text-neutral-400">Почта</div><div>info@lalastore.ru</div></div>
              </div>
              <p className="mt-4 text-xs text-neutral-500">Пожалуйста, свяжитесь с нами перед посещением, чтобы мы могли согласовать время вашего визита и наличие товаров.</p>
              <button onClick={() => document.getElementById('mapFrame')?.scrollIntoView({ behavior: 'smooth', block: 'center' })} className="mt-5 bg-[#F5D25B] text-neutral-800 font-bold text-sm px-5 py-2 rounded-full">ПОКАЗАТЬ НА КАРТЕ</button>
            </div>
            <div className="lg:col-span-3 rounded-xl overflow-hidden border border-neutral-200 bg-neutral-200 min-h-[320px]">
              <iframe id="mapFrame" title="map" src="https://www.openstreetmap.org/export/embed.html?bbox=37.59%2C55.65%2C37.66%2C55.69&layer=mapnik&marker=55.67%2C37.625" className="w-full h-full min-h-[320px]" />
            </div>
          </div>
        </div>
      </section>

      {/* subscribe band */}
      <section id="subscribe-band" className="bg-neutral-200 py-8">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h2 className="text-xl font-bold text-neutral-800">Подпишитесь на нашу рассылку</h2>
          <p className="mt-2 text-sm text-neutral-600">Присоединяйтесь к программе LALA STORE, чтобы получать<br />постоянные скидки и персональные предложения</p>
          <button onClick={() => { go('subscribe'); setTimeout(() => document.getElementById('subEmail')?.focus(), 300) }} className="mt-4 bg-[#F5D25B] text-neutral-800 font-bold text-sm px-6 py-2 rounded-full">ОФОРМИТЬ ПОДПИСКУ</button>
        </div>
      </section>

      {/* about */}
      <section id="about" className="max-w-[1200px] mx-auto px-4 py-10 text-center">
        <h2 className="text-xl font-bold text-neutral-800">О компании</h2>
        <div className="mt-4 space-y-3 text-sm text-neutral-600 max-w-3xl mx-auto">
          <p>LalaStore — магазин качественной и модной одежды и товаров для новорождённых и малышей до года. У нас вы подберёте стильный комплект на выписку и базовый гардероб на первый год вашего ребёнка.</p>
          <p>Качество товаров на высоте, так как мы работаем только с проверенными поставщиками. Все изделия имеют сертификаты качества.</p>
          <p className="font-semibold text-neutral-800">Нам доверяют, и к нам возвращаются!</p>
        </div>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { icon: 'clock', title: 'Быстрая доставка', sub: 'Бережно доставляем товары\nпо России за 24 часа' },
            { icon: 'star', title: 'Гарантия качества', sub: 'Соответствуем требованиям\nи стандартам качества' },
            { icon: 'tag', title: 'Доступные цены', sub: 'Работаем напрямую с ведущими\nпроизводителями' },
          ].map((f) => (
            <div key={f.title} className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#F5D25B] flex items-center justify-center text-neutral-800">
                {f.icon === 'clock' && <ClockIcon />}
                {f.icon === 'star' && <StarIcon />}
                {f.icon === 'tag' && <TagIcon />}
              </div>
              <div className="mt-3 font-bold text-neutral-800 text-sm">{f.title}</div>
              <div className="mt-1 text-xs text-neutral-500 whitespace-pre-line">{f.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* subscribe form */}
      <section id="subscribe" className="bg-neutral-50 py-10">
        <div className="max-w-md mx-auto px-4 text-center">
          <h2 className="text-xl font-bold text-neutral-800">Подписаться на рассылку</h2>
          <form onSubmit={handleSub} className="mt-6 text-left">
            <label className="block text-xs text-neutral-500 mb-1">Почта</label>
            <div className="flex items-center gap-2">
              <input id="subEmail" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="e-mail.com" className="flex-1 bg-neutral-100 border border-neutral-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#F5D25B]" />
              <button type="submit" className="bg-[#F5D25B] text-neutral-800 font-bold text-sm px-4 py-2 rounded-lg">подписаться</button>
            </div>
            {emailStatus === 'success' && <p className="mt-3 text-sm text-green-600">Спасибо! Вы подписаны.</p>}
            {emailStatus === 'error' && <p className="mt-3 text-sm text-red-500">Введите корректный e-mail.</p>}
          </form>
        </div>
      </section>

      {/* footer */}
      <footer className="bg-neutral-800 text-neutral-300 text-xs py-6 mt-6">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>© 2026 Lala Store. Все права защищены.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">Политика конфиденциальности</a>
            <a href="#" className="hover:text-white">Контакты</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Catalog
