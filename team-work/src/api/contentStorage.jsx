const KEYS = {
  news: 'lala_store_news_v1',
  reviews: 'lala_store_reviews_v1',
  questions: 'lala_store_questions_v1',
};

const DEFAULT_ARTICLE_CONTENT = JSON.stringify([
  {
    heading: 'Самые популярные бренды одежды в нашем магазине:',
    text: 'В интернет-магазине Lalastore.ru представлено более 100 видов конвертов известных марок. У нас вы точно найдете идеальные детские вещи.',
  },
  {
    heading: 'Как получить товар?',
    text: 'При оформлении заказа вы выбираете подходящий способ доставки: почтой России, Сдэк или курьером. Подробнее об условиях получения товара читайте в нашем разделе «Как купить».',
  },
  {
    heading: 'Что делать, если не подойдет размер/фасон/цвет?',
    text: 'Вы в праве отказаться от товаров в течение 7 дней с момента его получения. Для этого необходимо обратиться к менеджерам нашей компании через онлайн-чат или по телефону +7 (916) 361 30 00. Проконсультируем по дальнейшим действиям.',
  },
  {
    heading: 'Покупать у нас — одно удовольствие!',
    text: 'Мы любим своих клиентов и создаем все условия для комфортной покупки товаров и приятного получения заказа: одежда полностью соответствует картинке и описанию на сайте. Гарантируем качество и безопасную транспортировку.',
  },
]);

const SEED_NEWS = Array.from({ length: 8 }, (_, idx) => ({
  id: idx + 1,
  title: 'Новая коллекция летних конвертов 2022 уже в продаже!',
  date: '3 марта 2022',
  image: '/images/news-summer.jpg',
  excerpt:
    'Рады сообщить, что в нашем интернет-магазине Lalastore.ru поступила новая коллекция летних конвертов для деток.',
  content: DEFAULT_ARTICLE_CONTENT,
}));

const SEED_REVIEWS = [
  {
    id: 1,
    author_name: 'Анна Смирнова',
    text: 'Очень мягкий муслиновый конверт, идеально подошел для летней выписки. Цвет точно как на фото.',
    date: '02.03.2022',
    type: 'product',
    product_name: 'Летний конверт на выписку «Нежность»',
  },
  {
    id: 2,
    author_name: 'Мария Козлова',
    text: 'Комбинезон классный, швы аккуратные, после стирки не сел. Будем заказывать еще!',
    date: '05.03.2022',
    type: 'product',
    product_name: 'Комбинезон детский хлопковый',
  },
];

const SEED_QUESTIONS = [
  {
    id: 1,
    name: 'Елена Соколова',
    phone: '+7 916 555-12-34',
    email: 'elena@example.ru',
    question:
      'Подскажите, есть ли в шоуруме летние конверты из новой коллекции в бежевом цвете?',
    source: 'contacts',
    answered: 0,
    created_at: '03.03.2022 14:20',
  },
];

const SEEDS = {
  news: SEED_NEWS,
  reviews: SEED_REVIEWS,
  questions: SEED_QUESTIONS,
};

function readTable(table) {
  const key = KEYS[table];
  let raw = null;
  try {
    raw = localStorage.getItem(key);
  } catch {
    return [...(SEEDS[table] || [])];
  }
  if (raw === null) {
    const initial = [...(SEEDS[table] || [])];
    writeTable(table, initial);
    return initial;
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeTable(table, rows) {
  try {
    localStorage.setItem(KEYS[table], JSON.stringify(rows));
  } catch {
    // ignore quota errors
  }
}

function nextNumericId(rows) {
  return rows.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
}

function formatRussianDate(dateObj = new Date()) {
  const months = [
    'января',
    'февраля',
    'марта',
    'апреля',
    'мая',
    'июня',
    'июля',
    'августа',
    'сентября',
    'октября',
    'ноября',
    'декабря',
  ];
  return `${dateObj.getDate()} ${months[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
}

function formatDotDate(dateObj = new Date()) {
  const dd = String(dateObj.getDate()).padStart(2, '0');
  const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
  const yyyy = dateObj.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
}

export const newsApi = {
  async getAll() {
    return readTable('news');
  },
  async getById(id) {
    const found = readTable('news').find((item) => String(item.id) === String(id));
    if (!found) throw new Error('Новость не найдена');
    return found;
  },
  async create(payload) {
    const rows = readTable('news');
    const title = (payload?.title || '').trim();
    if (!title) throw new Error('Заголовок обязателен');
    const created = {
      id: nextNumericId(rows),
      title,
      date: (payload?.date || '').trim() || formatRussianDate(),
      image: (payload?.image || '').trim(),
      excerpt: (payload?.excerpt || '').trim(),
      content:
        typeof payload?.content === 'string' && payload.content.trim()
          ? payload.content
          : JSON.stringify([{ heading: '', text: payload?.excerpt || title }]),
    };
    writeTable('news', [...rows, created]);
    return created;
  },
  async update(id, payload) {
    const rows = readTable('news');
    const idx = rows.findIndex((item) => String(item.id) === String(id));
    if (idx === -1) throw new Error('Новость не найдена');
    const existing = rows[idx];
    const title = (payload?.title || '').trim();
    if (!title) throw new Error('Заголовок обязателен');
    const updated = {
      ...existing,
      title,
      date: (payload?.date || existing.date).trim(),
      image: payload?.image !== undefined ? String(payload.image).trim() : existing.image,
      excerpt: payload?.excerpt !== undefined ? String(payload.excerpt).trim() : existing.excerpt,
      content: payload?.content !== undefined ? String(payload.content) : existing.content,
    };
    const nextRows = [...rows];
    nextRows[idx] = updated;
    writeTable('news', nextRows);
    return updated;
  },
  async remove(id) {
    const rows = readTable('news');
    writeTable(
      'news',
      rows.filter((item) => String(item.id) !== String(id))
    );
    return { deleted: true, id };
  },
};

export const reviewsApi = {
  async getAll(type) {
    const rows = readTable('reviews').slice().sort((a, b) => Number(b.id) - Number(a.id));
    if (type === 'store' || type === 'product') {
      return rows.filter((item) => item.type === type);
    }
    return rows;
  },
  async create(payload) {
    const rows = readTable('reviews');
    const authorName = (payload?.author_name || '').trim();
    const text = (payload?.text || '').trim();
    if (!authorName || !text) {
      throw new Error('Имя и текст отзыва обязательны');
    }
    const created = {
      id: nextNumericId(rows),
      author_name: authorName,
      text,
      date: formatDotDate(),
      type: payload?.type === 'product' ? 'product' : 'store',
      product_name: (payload?.product_name || '').trim(),
    };
    writeTable('reviews', [...rows, created]);
    return created;
  },
  async remove(id) {
    const rows = readTable('reviews');
    writeTable(
      'reviews',
      rows.filter((item) => String(item.id) !== String(id))
    );
    return { deleted: true, id };
  },
};

export const questionsApi = {
  async getAll() {
    return readTable('questions').slice().sort((a, b) => Number(b.id) - Number(a.id));
  },
  async create(payload) {
    const rows = readTable('questions');
    const name = (payload?.name || '').trim();
    const question = (payload?.question || '').trim();
    if (!name || !question) {
      throw new Error('Имя и вопрос обязательны');
    }
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const min = String(now.getMinutes()).padStart(2, '0');
    const created = {
      id: nextNumericId(rows),
      name,
      phone: (payload?.phone || '').trim(),
      email: (payload?.email || '').trim(),
      question,
      source: (payload?.source || 'contacts').trim(),
      answered: 0,
      created_at: `${formatDotDate(now)} ${hh}:${min}`,
    };
    writeTable('questions', [...rows, created]);
    return created;
  },
  async toggleAnswered(id, answered) {
    const rows = readTable('questions');
    const idx = rows.findIndex((item) => String(item.id) === String(id));
    if (idx === -1) throw new Error('Вопрос не найден');
    const updated = {
      ...rows[idx],
      answered: answered ? 1 : 0,
    };
    const nextRows = [...rows];
    nextRows[idx] = updated;
    writeTable('questions', nextRows);
    return updated;
  },
  async remove(id) {
    const rows = readTable('questions');
    writeTable(
      'questions',
      rows.filter((item) => String(item.id) !== String(id))
    );
    return { deleted: true, id };
  },
};
