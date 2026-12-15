import express from 'express';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const dbPath = path.join(__dirname, 'lalastore.db');
const db = new DatabaseSync(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS news (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    date TEXT NOT NULL,
    image TEXT DEFAULT '',
    excerpt TEXT DEFAULT '',
    content TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    author_name TEXT NOT NULL,
    text TEXT NOT NULL,
    date TEXT NOT NULL,
    type TEXT NOT NULL DEFAULT 'store',
    product_name TEXT DEFAULT '',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    question TEXT NOT NULL,
    source TEXT DEFAULT 'contacts',
    answered INTEGER NOT NULL DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`);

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

const newsCount = db.prepare('SELECT COUNT(*) AS count FROM news').get().count;
if (newsCount === 0) {
  const defaultArticleContent = JSON.stringify([
    {
      heading: 'Самые популярные бренды одежды в нашем магазине:',
      text: 'В интернет-магазине LalaStore.ru представлено более 100 видов конвертов известных марок. У нас вы точно найдете идеальные детские вещи.',
    },
    {
      heading: 'Как получить товар?',
      text: 'При оформлении заказа вы выбираете подходящий способ доставки: почтой России, СДЭК или курьером. Подробнее об условиях получения товара читайте в нашем разделе «Как купить».',
    },
    {
      heading: 'Что делать, если не подойдет размер/фасон/цвет?',
      text: 'Вы в праве отказаться от товаров в течение 7 дней с момента его получения. Для этого необходимо обратиться к менеджерам нашей компании через онлайн-чат или по телефону +7 (916) 361-30-00. Проконсультируем по дальнейшим действиям.',
    },
    {
      heading: 'Покупать у нас — одно удовольствие!',
      text: 'Мы любим своих клиентов и создаем все условия для комфортной покупки товаров и приятного получения заказа: одежда полностью соответствует картинке и описанию, материалы бережно отобраны для малышей.',
    },
  ]);

  const insertNews = db.prepare(
    'INSERT INTO news (title, date, image, excerpt, content) VALUES (?, ?, ?, ?, ?)'
  );

  const seedItems = [
    {
      title: 'Новая коллекция летних конвертов 2022 уже в продаже!',
      date: '3 марта 2022',
      image: '/images/news-summer.jpg',
      excerpt:
        'Рады сообщить, что в нашем интернет-магазине LalaStore.ru поступила новая коллекция летних конвертов для деток для лета.',
      content: defaultArticleContent,
    },
    {
      title: 'Новая коллекция летних конвертов 2022 уже в продаже!',
      date: '3 марта 2022',
      image: '/images/news-summer.jpg',
      excerpt:
        'Легкие дышащие ткани из 100% органического хлопка и муслина уже доступны для заказа в нашем каталоге.',
      content: defaultArticleContent,
    },
    {
      title: 'Новая коллекция летних конвертов 2022 уже в продаже!',
      date: '3 марта 2022',
      image: '/images/news-summer.jpg',
      excerpt:
        'Обновление весенне-летнего ассортимента для новорожденных с доставкой по всей России и шоурумом в Москве.',
      content: defaultArticleContent,
    },
    {
      title: 'Новая коллекция летних конвертов 2022 уже в продаже!',
      date: '3 марта 2022',
      image: '/images/news-summer.jpg',
      excerpt:
        'Специальные комплекты на выписку и для прогулок в теплую погоду теперь представлены в нежных пастельных оттенках.',
      content: defaultArticleContent,
    },
    {
      title: 'Новая коллекция летних конвертов 2022 уже в продаже!',
      date: '3 марта 2022',
      image: '/images/news-summer.jpg',
      excerpt:
        'Все модели прошли строгий контроль качества и сертифицированы для малышей с первых дней жизни.',
      content: defaultArticleContent,
    },
    {
      title: 'Новая коллекция летних конвертов 2022 уже в продаже!',
      date: '3 марта 2022',
      image: '/images/news-summer.jpg',
      excerpt:
        'Приходите познакомиться с новинками лично в наш шоурум на Электролитном проезде или оформляйте заказ онлайн.',
      content: defaultArticleContent,
    },
    {
      title: 'Новая коллекция летних конвертов 2022 уже в продаже!',
      date: '3 марта 2022',
      image: '/images/news-summer.jpg',
      excerpt:
        'Удобная размерная сетка, быстрая отправка СДЭК и Почтой России, а также помощь менеджеров при выборе.',
      content: defaultArticleContent,
    },
    {
      title: 'Новая коллекция летних конвертов 2022 уже в продаже!',
      date: '3 марта 2022',
      image: '/images/news-summer.jpg',
      excerpt:
        'Соберите идеальный первый гардероб для малыша вместе с LalaStore.ru.',
      content: defaultArticleContent,
    },
  ];

  for (const item of seedItems) {
    insertNews.run(item.title, item.date, item.image, item.excerpt, item.content);
  }
}

const reviewsCount = db.prepare('SELECT COUNT(*) AS count FROM reviews').get().count;
if (reviewsCount === 0) {
  const insertReview = db.prepare(
    'INSERT INTO reviews (author_name, text, date, type, product_name) VALUES (?, ?, ?, ?, ?)'
  );
  insertReview.run(
    'Анна Смирнова',
    'Очень мягкий муслиновый конверт, идеально подошел для летней выписки. Цвет точно как на фото.',
    '02.03.2022',
    'product',
    'Летний конверт на выписку «Нежность»'
  );
  insertReview.run(
    'Мария Козлова',
    'Комбинезон классный, швы аккуратные, после стирки не сел. Будем заказывать еще!',
    '05.03.2022',
    'product',
    'Комбинезон детский хлопковый'
  );
}

const questionsCount = db.prepare('SELECT COUNT(*) AS count FROM questions').get().count;
if (questionsCount === 0) {
  db.prepare(
    'INSERT INTO questions (name, phone, email, question, source, answered) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(
    'Елена Соколова',
    '+7 916 555-12-34',
    'elena@example.ru',
    'Подскажите, есть ли в шоуруме летние конверты из новой коллекции в бежевом цвете?',
    'contacts',
    0
  );
}

app.get('/api/news', (_req, res) => {
  const rows = db.prepare('SELECT * FROM news ORDER BY id ASC').all();
  res.json(rows);
});

app.get('/api/news/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM news WHERE id = ?').get(Number(req.params.id));
  if (!row) return res.status(404).json({ error: 'Новость не найдена' });
  return res.json(row);
});

app.post('/api/news', (req, res) => {
  const { title, date, image, excerpt, content } = req.body || {};
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Заголовок обязателен' });
  }
  const cleanDate = date && date.trim() ? date.trim() : formatRussianDate();
  const cleanContent =
    typeof content === 'string' && content.trim()
      ? content
      : JSON.stringify([{ heading: '', text: excerpt || title }]);
  const result = db
    .prepare('INSERT INTO news (title, date, image, excerpt, content) VALUES (?, ?, ?, ?, ?)')
    .run(title.trim(), cleanDate, (image || '').trim(), (excerpt || '').trim(), cleanContent);
  const created = db.prepare('SELECT * FROM news WHERE id = ?').get(result.lastInsertRowid);
  return res.status(201).json(created);
});

app.put('/api/news/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM news WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Новость не найдена' });
  const { title, date, image, excerpt, content } = req.body || {};
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Заголовок обязателен' });
  }
  db.prepare(
    'UPDATE news SET title = ?, date = ?, image = ?, excerpt = ?, content = ? WHERE id = ?'
  ).run(
    title.trim(),
    (date || existing.date).trim(),
    image !== undefined ? String(image).trim() : existing.image,
    excerpt !== undefined ? String(excerpt).trim() : existing.excerpt,
    content !== undefined ? String(content) : existing.content,
    id
  );
  const updated = db.prepare('SELECT * FROM news WHERE id = ?').get(id);
  return res.json(updated);
});

app.delete('/api/news/:id', (req, res) => {
  const id = Number(req.params.id);
  const result = db.prepare('DELETE FROM news WHERE id = ?').run(id);
  if (result.changes === 0) return res.status(404).json({ error: 'Новость не найдена' });
  return res.json({ deleted: true, id });
});

app.get('/api/reviews', (req, res) => {
  const { type } = req.query;
  if (type === 'store' || type === 'product') {
    return res.json(
      db.prepare('SELECT * FROM reviews WHERE type = ? ORDER BY id DESC').all(type)
    );
  }
  return res.json(db.prepare('SELECT * FROM reviews ORDER BY id DESC').all());
});

app.post('/api/reviews', (req, res) => {
  const { author_name, text, type = 'store', product_name = '' } = req.body || {};
  if (!author_name || !author_name.trim() || !text || !text.trim()) {
    return res.status(400).json({ error: 'Имя и текст отзыва обязательны' });
  }
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  const dateStr = `${dd}.${mm}.${yyyy}`;
  const cleanType = type === 'product' ? 'product' : 'store';
  const result = db
    .prepare(
      'INSERT INTO reviews (author_name, text, date, type, product_name) VALUES (?, ?, ?, ?, ?)'
    )
    .run(author_name.trim(), text.trim(), dateStr, cleanType, (product_name || '').trim());
  const created = db.prepare('SELECT * FROM reviews WHERE id = ?').get(result.lastInsertRowid);
  return res.status(201).json(created);
});

app.delete('/api/reviews/:id', (req, res) => {
  const id = Number(req.params.id);
  const result = db.prepare('DELETE FROM reviews WHERE id = ?').run(id);
  if (result.changes === 0) return res.status(404).json({ error: 'Отзыв не найден' });
  return res.json({ deleted: true, id });
});

app.get('/api/questions', (_req, res) => {
  res.json(db.prepare('SELECT * FROM questions ORDER BY id DESC').all());
});

app.post('/api/questions', (req, res) => {
  const { name, phone, email, question, source = 'contacts' } = req.body || {};
  if (!name || !name.trim() || !question || !question.trim()) {
    return res.status(400).json({ error: 'Имя и вопрос обязательны' });
  }
  const result = db
    .prepare(
      'INSERT INTO questions (name, phone, email, question, source, answered) VALUES (?, ?, ?, ?, ?, 0)'
    )
    .run(
      name.trim(),
      (phone || '').trim(),
      (email || '').trim(),
      question.trim(),
      (source || 'contacts').trim()
    );
  const created = db
    .prepare('SELECT * FROM questions WHERE id = ?')
    .get(result.lastInsertRowid);
  return res.status(201).json(created);
});

app.patch('/api/questions/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM questions WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Вопрос не найден' });
  const nextAnswered =
    req.body && req.body.answered !== undefined
      ? req.body.answered
        ? 1
        : 0
      : existing.answered
        ? 0
        : 1;
  db.prepare('UPDATE questions SET answered = ? WHERE id = ?').run(nextAnswered, id);
  return res.json(db.prepare('SELECT * FROM questions WHERE id = ?').get(id));
});

app.delete('/api/questions/:id', (req, res) => {
  const id = Number(req.params.id);
  const result = db.prepare('DELETE FROM questions WHERE id = ?').run(id);
  if (result.changes === 0) return res.status(404).json({ error: 'Вопрос не найден' });
  return res.json({ deleted: true, id });
});

app.listen(PORT, () => {
  console.log(`LalaSTORE API server running at http://localhost:${PORT}`);
});
