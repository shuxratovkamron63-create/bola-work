import { useState } from "react";

/* ---------- Ma'lumotlar ---------- */

const NAV = ["Главная", "Как купить", "Доставка", "О компании", "Мы в Instagram", "Акции"];

const TABS = ["О компании", "Новости", "Отзывы", "Контакты", "Лицензии"];

const DROPDOWN = ["Оплата и возврат", "Условия доставки", "Как купить"];

const COMPANY = [
  ["Название компании:", "ООО \"СБВ ГРУПП\""],
  ["ИНН / КПП:", "7713795458 / 771701001"],
  ["ОГРН:", "5147746119220"],
  ["Фактический адрес:", "г. Москва, Электролитный проезд, д. 3Б, строение 6"],
  ["Телефон:", "+7 916 361-30-00"],
  ["e-mail:", "lalastore.ru@yandex.ru"],
];

const PRODUCTS = [
  "Нательные комбинезоны",
  "Песочники",
  "Боди",
  "Комбинезоны из футера",
  "Комбинезоны вязаные",
  "Демисезонные комбинезоны",
  "Комбинезоны-трансформеры",
  "Головные уборы",
  "Носочки",
  "Нагрудники",
];

const ADVANTAGES = [
  "Индивидуальный подход к каждому покупателю.",
  "Менеджер, который знает детали заказов.",
  "Комплексный подход к товарам и услугам.",
  "Доставка товаров до квартиры в течение 24 часов.",
  "Широкий ассортимент вещей. Мы работаем с большим количеством поставщиков для удовлетворения самых разнообразных потребностей клиента.",
  "Мы работаем со всеми регионами России, организовывая оплату и доставку заказов до любого населенного пункта России удобным Вам способом.",
  "Качественная продукция от крупнейших поставщиков.",
];

const FOOTER_LEFT = ["Главная", "Как купить", "Доставка", "О компании", "Мы в Instagram", "Акции", "Новости"];

const FOOTER_RIGHT = ["Как купить", "Отзывы", "Контакты", "Лицензии", "Оплата и возврат", "Условия доставки"];

const ICONS = {
  pin: <><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  heart: <path d="M12 20s-8-4.9-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.1-8 11-8 11z" />,
  bag: <><rect x="3" y="5" width="18" height="15" rx="2" /><path d="M9 9c0 4 6 4 6 0" /></>,
  user: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="10" r="3" /><path d="M6.5 18.5c1-4 10-4 11 0" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
};

export default function App() {
  const [active, setActive] = useState(TABS[0]);
  const [open, setOpen] = useState(true); // rasmdagidek ochiq turadi

  const handleClick = (tab) => {
    setActive(tab);
    setOpen(tab === TABS[0] ? !open : false);
  };

  const renderIcon = (name, className = "h-4 w-4", filled = false) => (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );

  // Logotip: o'z faylingiz bo'lsa, shu yerga <img src="/logo.svg" /> qo'ying
  const logo = (
    <a href="#" className="flex items-center gap-3" aria-label="LalaStore">
      <span className="h-11 w-14 rounded-t-full rounded-bl-full bg-[#b9bfd6]" />
      <span className="font-['Playfair_Display',serif] text-2xl font-bold leading-[0.9] text-[#2f3454]">
        LALA<br />STORE
      </span>
    </a>
  );

  const h2 = "font-['Montserrat',sans-serif] text-2xl font-bold";


  return (
    <div className="min-h-screen bg-white font-['Open_Sans',sans-serif] text-[#2f3454]">
      {/* ---------- Header ---------- */}
      <header>
        <div className="border-b border-gray-200 bg-[#f7f7f8] text-xs">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
            <div className="flex flex-wrap gap-6">
              <span className="flex items-center gap-2">
                {renderIcon("pin")} г. Москва, Электролитный проезд 3Б стр 6
              </span>
              <a href="tel:+79163613000" className="flex items-center gap-2">
                {renderIcon("phone")} +7 916 361-30-00
              </a>
            </div>
            <nav className="flex flex-wrap gap-6 text-gray-400">
              <a href="#" className="hover:text-[#2f3454]">Каталог ▾</a>
              {NAV.map((item) => (
                <a
                  key={item}
                  href="#"
                  className={`hover:text-[#2f3454] ${item === "Главная" ? "font-semibold text-[#2f3454]" : ""}`}
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 py-4">
          {logo}

          <form
            onSubmit={(e) => e.preventDefault()}
            className="order-last flex w-full items-center rounded-full bg-[#f4f4f5] md:order-none md:w-auto md:max-w-xl md:flex-1"
          >
            {renderIcon("search", "ml-4 h-5 w-5 text-gray-400")}
            <input
              type="search"
              placeholder="Начните писать"
              aria-label="Поиск"
              className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm outline-none"
            />
            <button type="submit" className="rounded-full bg-[#f9d35b] px-8 py-2.5 text-xs font-bold uppercase text-white transition hover:brightness-95">
              Найти
            </button>
          </form>

          <div className="flex gap-8 text-[10px] text-gray-500">
            {[
              ["heart", "Избранное"],
              ["bag", "Корзина"],
              ["user", "Войти"],
            ].map(([icon, label]) => (
              <button type="button" key={icon} className="flex flex-col items-center gap-1">
                {renderIcon(icon, `h-6 w-6 ${icon === "heart" ? "text-[#f9d35b]" : "text-[#2f3454]"}`, icon === "heart")}
                {label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <h1 className="py-4 text-center font-['Montserrat',sans-serif] text-2xl font-bold">О компании</h1>
      <div className="bg-[#f4f4f5]">
        <p className="mx-auto max-w-6xl px-4 py-2 text-xs text-gray-400">
          <a href="#">Главная</a> - О компании
        </p>
      </div>

      {/* ---------- Tablar ---------- */}
      <div className="mt-1">
        <div className="bg-[#f4f4f5]">
          <ul className="mx-auto grid max-w-6xl grid-cols-2 px-4 py-3 sm:grid-cols-5">
            {TABS.map((tab) => (
              <li key={tab} className="relative border-x border-gray-300">
                <button type="button"
                  onClick={() => handleClick(tab)}
                  aria-expanded={tab === TABS[0] ? open : undefined}
                  className={`w-full py-2 text-sm ${active === tab ? "font-bold" : "text-gray-400 hover:text-[#2f3454]"}`}
                >
                  {tab}
                  {tab === TABS[0] && <span className="ml-2 text-[10px]">▼</span>}
                </button>


                {tab === TABS[0] && open && (
                  <ul className="absolute inset-x-0 top-full z-10 mt-3 bg-[#ececee] py-2 text-xs">
                    {DROPDOWN.map((item) => (
                      <li key={item}>
                        <a href="#" className="block px-3 py-1.5 hover:bg-gray-200">{item}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ---------- Asosiy kontent ---------- */}
      <main className="mx-auto max-w-6xl px-4 pb-12 pt-28 text-sm leading-relaxed">
        <p>
          Наш магазин Lalastore.ru существует с 2019 года и всегда рад приветствовать Мам и Пап, своей теплой
          атмосферой. В нашем магазине, Вы всегда найдете качественную продукцию для Ваших малышей, на любое время
          года. У нас работают настоящие профессионалы, любящие и знающие свое дело, которые всегда помогут Вам.
          Покупка товара проста не только на первый взгляд, но так же легка в нашем магазине. Мы ценим каждого
          покупателя и знаем как осуществить Ваши покупки по самым приятным ценам.
        </p>

        <dl className="mt-6 space-y-2">
          {COMPANY.map(([label, value]) => (
            <div key={label} className="flex flex-col sm:flex-row sm:items-baseline">
              <dt className="flex items-baseline sm:w-52 sm:shrink-0">
                {label}
                <span className="mx-2 hidden flex-1 border-b border-gray-200 sm:block" />
              </dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 max-w-3xl font-semibold">
          Lalastore.ru — интернет-магазин товаров для самых маленьких. В нашем магазине вы сможете приобрести
          различные товары для новорожденных, такие как:
        </p>
        <ol className="mt-3 list-inside list-decimal text-gray-400">
          {PRODUCTS.map((p) => <li key={p}>{p}</li>)}
        </ol>

        <h2 className={`${h2} mt-8`}>Клиентский сервис на высоте!</h2>
        <p className="mt-3">
          Наши менеджеры — помощники и консультанты. Всегда помогут подобрать необходимые товары для Ваших деток. А
          также подскажут, как оформить заказ и совершить оплату. Менеджеры отвечают на вопросы в онлайн-чате и
          через формы обратной связи.
        </p>
        <p className="mt-4 max-w-5xl font-semibold">
          Учитываем историю покупок и общения, чтобы персонализировать ответы и предложения. Нам важно решить вопрос
          быстро и качественно. Формирование долгосрочных отношений — одна из главных целей. Понимаем, что проще
          покупать товары в магазине, где предпочтения уже знают и помогают с выбором.
        </p>

        <h2 className={`${h2} mt-8`}>Почему стоит выбрать магазин для детей Lalastore.ru?</h2>
        <p className="mt-3">Для этого предлагаем комплексный подход — наша команда выполнит все задачи!</p>
        <ul className="mt-4 space-y-2 text-gray-400">
          {ADVANTAGES.map((a) => <li key={a}>— {a}</li>)}
        </ul>

        <p className="mt-6">
          Сделаем жизнь ярче, уютнее и комфортнее. В интернет-магазине Lalastore.ru найдется товар, который нужен
          именно Вам и Вашим малышам.
        </p>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-gray-200 text-xs">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-6 md:grid-cols-3">
          <div className="grid grid-cols-2 gap-4">
            {[FOOTER_LEFT, FOOTER_RIGHT].map((column, i) => (
              <ul key={i} className="space-y-2 text-gray-400">
                {column.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className={`hover:text-[#2f3454] ${item === "Главная" ? "font-bold text-[#2f3454]" : ""}`}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </div>


          <div className="flex flex-col items-center gap-3">
            {logo}
            <p className="text-gray-400">2022 © «LalaSTORE»</p>
            {/* Rasmiy to'lov logotiplarini shu yerga <img> qilib qo'ying */}
            <div className="flex items-center gap-4 font-bold text-[#2f3454]">
              <span>МИР</span>
              <span>PayKeeper</span>
              <span>Mastercard</span>
              <span>VISA</span>
            </div>
            <a href="#" className="text-gray-400 underline">Политика конфиденциальности</a>
          </div>

          <address className="space-y-3 not-italic text-gray-500 md:justify-self-end">
            <p className="flex gap-3">
              {renderIcon("pin", "h-4 w-4 text-[#2f3454]")}
              <span>Адрес шоурума:, г. Москва,<br />Электролитный проезд 3Б стр 6</span>
            </p>
            <a href="mailto:info@lalastore.ru" className="flex gap-3">
              {renderIcon("mail", "h-4 w-4 text-[#2f3454]")} info@lalastore.ru
            </a>
            <a href="tel:+79163613000" className="flex gap-3">
              {renderIcon("phone", "h-4 w-4 text-[#2f3454]")} +7 916 361-30-00
            </a>
          </address>
        </div>
      </footer>
    </div>
  );
}
