import http from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { randomBytes, timingSafeEqual } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const dataDir = process.env.TEA_MAX_DATA_DIR
  ? path.resolve(process.env.TEA_MAX_DATA_DIR)
  : path.join(root, 'data');
const uploadsDir = process.env.TEA_MAX_UPLOADS_DIR
  ? path.resolve(process.env.TEA_MAX_UPLOADS_DIR)
  : path.join(root, 'public', 'uploads');
const imagesDir = path.join(root, 'public', 'images');

await mkdir(dataDir, { recursive: true });
await mkdir(uploadsDir, { recursive: true });

const dbFile = path.join(dataDir, 'store.json');
const adminKeyFile = path.join(dataDir, 'admin.key');
const image = (name) => `/images/${name}`;

const seed = {
  products: [
    {
      id: '32978459390',
      name: 'Боди без рукавов «ФРУК-ТИК», розовый',
      article: '32978459390',
      category: 'Боди',
      price: 349,
      currency: '₽/шт',
      sizes: ['74', '75', '76'],
      colors: ['розовый', 'молочный', 'голубой'],
      status: 'На складе',
      stock: 28,
      images: [
        image('body-cream.png'),
        image('body-print.png'),
        image('body-blue.png'),
        image('body-pink.png'),
      ],
      description: [
        'Боди-майка из мягчайшего интерлока. Прекрасный вариант для жаркого лета.',
        'Кнопки расположены на плечиках и между ножками, что позволяет быстро переодеть малыша или сменить подгузник.',
        'Состав: 100% хлопок',
      ],
      reviews: [],
    },
    {
      id: '32978459391',
      name: 'Боди без рукавов «ФРУК-ТИК», принт',
      article: '32978459391',
      category: 'Боди',
      price: 349,
      currency: '₽/шт',
      sizes: ['74', '75', '76'],
      colors: ['персиковый'],
      status: 'В наличии',
      stock: 14,
      images: [image('body-print.png'), image('body-bear.png')],
      description: [
        'Мягкий хлопковый боди для тёплых летних дней.',
        'Удобные кнопки помогают быстро переодеть малыша.',
        'Состав: 100% хлопок',
      ],
      reviews: [
        {
          id: 'r1',
          name: 'Иван Иванов',
          date: '12.02.2022',
          text: 'Товар хороший, все понравилось, рекомендую!',
        },
        {
          id: 'r2',
          name: 'Сергей Петров',
          date: '11.12.2022',
          text: 'Равным образом, постоянное информационно-пропагандистское обеспечение нашей деятельности способствует повышению качества направлений прогрессивного развития. Также как граница обучения кадров в значительной степени обусловливает важность модели развития.',
        },
        {
          id: 'r3',
          name: 'Иван Иванов',
          date: '12.02.2022',
          text: 'Товар хороший, все понравилось, рекомендую!',
        },
        {
          id: 'r4',
          name: 'Сергей Петров',
          date: '11.12.2022',
          text: 'Равным образом, постоянное информационно-пропагандистское обеспечение нашей деятельности способствует повышению качества направлений прогрессивного развития. Также как граница обучения кадров в значительной степени обусловливает важность модели развития.',
        },
      ],
    },
    {
      id: '32978459392',
      name: 'Боди без рукавов «ФРУК-ТИК», голубой',
      article: '32978459392',
      category: 'Боди',
      price: 349,
      currency: '₽/шт',
      sizes: ['74', '75', '76'],
      colors: ['голубой'],
      status: 'В наличии',
      stock: 9,
      images: [image('body-blue.png'), image('body-cream.png')],
      description: [
        'Нежный боди из хлопкового интерлока.',
        'Кнопки на плечах и между ножками для удобства родителей.',
        'Состав: 100% хлопок',
      ],
      reviews: [],
    },
    {
      id: '32978459393',
      name: 'Боди с коротким рукавом «Мишка»',
      article: '32978459393',
      category: 'Боди',
      price: 399,
      currency: '₽/шт',
      sizes: ['74', '75', '76'],
      colors: ['молочный'],
      status: 'В наличии',
      stock: 12,
      images: [image('body-bear.png'), image('body-print.png')],
      description: [
        'Хлопковый боди для ежедневных прогулок.',
        'Мягкий материал и удобные кнопки.',
        'Состав: 100% хлопок',
      ],
      reviews: [],
    },
  ],
  applications: [],
};

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

async function readDB() {
  try {
    const raw = await readFile(dbFile, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      products: Array.isArray(parsed.products) ? parsed.products : [],
      applications: Array.isArray(parsed.applications) ? parsed.applications : [],
    };
  } catch {
    const initial = structuredClone(seed);
    await writeFile(dbFile, JSON.stringify(initial, null, 2));
    return initial;
  }
}

async function saveDB(db) {
  await writeFile(dbFile, JSON.stringify(db, null, 2));
}

async function loadAdminKey() {
  try {
    const existing = (await readFile(adminKeyFile, 'utf8')).trim();
    if (existing) return existing;
  } catch {
    // Generate a new admin key on first startup.
  }
  const generated = randomBytes(18).toString('base64url');
  await writeFile(adminKeyFile, generated, { mode: 0o600 });
  if (process.env.NO_LISTEN !== '1') {
    console.log(`\nAdmin paroli (bir marta ko‘rsatiladi): ${generated}\n`);
  }
  return generated;
}

const adminKey = await loadAdminKey();
const sessions = new Set();
const ADMIN_COOKIE = 'tea_admin';

const send = (res, status, data, headers = {}) => {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...headers,
  });
  res.end(JSON.stringify(data));
};

function getCookie(req) {
  const header = req.headers.cookie || '';
  for (const part of header.split(';')) {
    const trimmed = part.trim();
    if (trimmed.startsWith(`${ADMIN_COOKIE}=`)) {
      return trimmed.slice(ADMIN_COOKIE.length + 1);
    }
  }
  return undefined;
}

async function jsonBody(req, limit = 2_000_000) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > limit) {
      throw new HttpError(413, 'Fayl hajmi juda katta');
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
  } catch {
    throw new HttpError(400, 'Некорректный JSON');
  }
}

function toStringArray(value) {
  return Array.isArray(value)
    ? value.map((item) => String(item).trim()).filter(Boolean)
    : [];
}

function normalizeProductInput(body, existing = null) {
  const name = String(body.name ?? existing?.name ?? '').trim();
  const article = String(body.article ?? existing?.article ?? '').trim();
  const price = Number(body.price ?? existing?.price);

  if (!name || !article || !Number.isFinite(price) || price <= 0) {
    throw new HttpError(400, 'Заполните название, артикул и корректную цену');
  }

  const stock = Number(body.stock ?? existing?.stock ?? 0);
  return {
    id: existing ? existing.id : String(body.id || randomBytes(6).toString('hex')).trim(),
    name,
    article,
    category: String(body.category ?? existing?.category ?? 'Боди').trim() || 'Боди',
    price,
    currency: String(body.currency ?? existing?.currency ?? '₽/шт').trim() || '₽/шт',
    sizes: body.sizes !== undefined ? toStringArray(body.sizes) : existing?.sizes || [],
    colors: body.colors !== undefined ? toStringArray(body.colors) : existing?.colors || [],
    status: String(body.status ?? existing?.status ?? (stock > 0 ? 'В наличии' : 'Нет в наличии')).trim(),
    stock: Number.isFinite(stock) && stock >= 0 ? stock : 0,
    images: body.images !== undefined ? toStringArray(body.images) : existing?.images || [],
    description:
      body.description !== undefined ? toStringArray(body.description) : existing?.description || [],
    reviews: existing?.reviews || [],
  };
}

export async function api(req, res, url) {
  const p = url.pathname;

  if (req.method === 'GET' && p === '/api/health') {
    return send(res, 200, { ok: true });
  }

  const db = await readDB();

  if (req.method === 'GET' && p === '/api/products') {
    return send(res, 200, { products: db.products });
  }

  if (req.method === 'GET' && p.startsWith('/api/products/')) {
    const id = decodeURIComponent(p.slice('/api/products/'.length));
    const product = db.products.find((x) => x.id === id);
    return product
      ? send(res, 200, { product })
      : send(res, 404, { error: 'Товар не найден' });
  }

  if (req.method === 'POST' && p === '/api/reviews') {
    const b = await jsonBody(req);
    const product = db.products.find((x) => x.id === String(b.productId ?? ''));
    if (!product) {
      return send(res, 404, { error: 'Товар не найден' });
    }
    if (!b.name?.trim() || !b.text?.trim()) {
      return send(res, 400, { error: 'Укажите имя и текст отзыва' });
    }
    const review = {
      id: randomBytes(8).toString('hex'),
      name: b.name.trim().slice(0, 80),
      date: new Intl.DateTimeFormat('ru-RU').format(new Date()),
      text: b.text.trim().slice(0, 2500),
    };
    product.reviews.unshift(review);
    await saveDB(db);
    return send(res, 201, { review, product });
  }

  if (req.method === 'POST' && p === '/api/applications') {
    const b = await jsonBody(req);
    if (!b.name?.trim() || !b.phone?.trim()) {
      return send(res, 400, { error: 'Заполните имя и телефон' });
    }
    const application = {
      id: randomBytes(8).toString('hex'),
      name: b.name.trim().slice(0, 100),
      phone: b.phone.trim().slice(0, 40),
      message: String(b.message || '').trim().slice(0, 1000),
      createdAt: new Date().toISOString(),
    };
    db.applications.unshift(application);
    await saveDB(db);
    return send(res, 201, { application });
  }

  if (req.method === 'POST' && p === '/api/admin/login') {
    const b = await jsonBody(req);
    const provided = Buffer.from(String(b.password || ''));
    const expected = Buffer.from(adminKey);
    if (provided.length !== expected.length || !timingSafeEqual(provided, expected)) {
      return send(res, 401, { error: 'Неверный пароль' });
    }
    const token = randomBytes(32).toString('hex');
    sessions.add(token);
    return send(
      res,
      200,
      { ok: true },
      { 'Set-Cookie': `${ADMIN_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=28800` }
    );
  }

  if (p.startsWith('/api/admin/')) {
    const token = getCookie(req);
    if (!token || !sessions.has(token)) {
      return send(res, 401, { error: 'Войдите в админ-панель' });
    }

    if (req.method === 'GET' && p === '/api/admin/session') {
      return send(res, 200, { ok: true });
    }
    if (req.method === 'GET' && p === '/api/admin/products') {
      return send(res, 200, { products: db.products });
    }
    if (req.method === 'POST' && p === '/api/admin/logout') {
      sessions.delete(token);
      return send(
        res,
        200,
        { ok: true },
        { 'Set-Cookie': `${ADMIN_COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0` }
      );
    }
    if (req.method === 'GET' && p === '/api/admin/applications') {
      return send(res, 200, { applications: db.applications });
    }
    if (req.method === 'POST' && p === '/api/admin/products') {
      const b = await jsonBody(req);
      const product = normalizeProductInput(b);
      if (db.products.some((x) => x.id === product.id)) {
        return send(res, 409, { error: 'Такой ID уже есть' });
      }
      db.products.unshift(product);
      await saveDB(db);
      return send(res, 201, { product });
    }

    const match = p.match(/^\/api\/admin\/products\/([^/]+)$/);
    if (match) {
      const id = decodeURIComponent(match[1]);
      const index = db.products.findIndex((x) => x.id === id);

      if (req.method === 'PUT') {
        if (index < 0) return send(res, 404, { error: 'Товар не найден' });
        const b = await jsonBody(req);
        const updated = normalizeProductInput(b, db.products[index]);
        db.products[index] = updated;
        await saveDB(db);
        return send(res, 200, { product: updated });
      }

      if (req.method === 'DELETE') {
        if (index < 0) return send(res, 404, { error: 'Товар не найден' });
        db.products.splice(index, 1);
        await saveDB(db);
        return send(res, 200, { ok: true });
      }
    }

    if (req.method === 'POST' && p === '/api/admin/upload') {
      const contentType = String(req.headers['content-type'] || '')
        .split(';')[0]
        .trim()
        .toLowerCase();
      const ext = {
        'image/jpeg': '.jpg',
        'image/png': '.png',
        'image/webp': '.webp',
        'image/avif': '.avif',
      }[contentType];

      if (!ext) {
        return send(res, 415, { error: 'Faqat JPG, PNG, WebP yoki AVIF rasm yuklang' });
      }

      const chunks = [];
      let size = 0;
      for await (const chunk of req) {
        size += chunk.length;
        if (size > 8 * 1024 * 1024) {
          return send(res, 413, { error: 'Rasm 8 MB dan kichik bo‘lsin' });
        }
        chunks.push(chunk);
      }
      const filename = randomBytes(10).toString('hex') + ext;
      await writeFile(path.join(uploadsDir, filename), Buffer.concat(chunks));
      return send(res, 201, { url: `/uploads/${filename}` });
    }
  }

  return send(res, 404, { error: 'Not found' });
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const PUBLIC_FILES = new Set([
  'index.html',
  'admin.html',
  'app.js',
  'admin.js',
  'styles.css',
  'admin.css',
]);

function resolveStaticFile(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    throw new HttpError(400, 'Bad request');
  }

  const relative = decoded === '/' ? 'index.html' : decoded.replace(/^\/+/, '');
  if (!relative || relative.includes('\0')) {
    throw new HttpError(400, 'Bad request');
  }

  if (PUBLIC_FILES.has(relative)) {
    return path.join(root, relative);
  }

  if (relative.startsWith('images/')) {
    const target = path.resolve(imagesDir, relative.slice('images/'.length));
    if (!target.startsWith(imagesDir + path.sep)) {
      throw new HttpError(403, 'Forbidden');
    }
    return target;
  }

  if (relative.startsWith('uploads/')) {
    const target = path.resolve(uploadsDir, relative.slice('uploads/'.length));
    if (!target.startsWith(uploadsDir + path.sep)) {
      throw new HttpError(403, 'Forbidden');
    }
    return target;
  }

  return null;
}

export async function handleRequest(req, res) {
  try {
    const url = new URL(req.url || '/', 'http://localhost');
    if (url.pathname.startsWith('/api/')) {
      return await api(req, res, url);
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return send(res, 405, { error: 'Method not allowed' });
    }

    const file = resolveStaticFile(url.pathname);
    if (!file) {
      return send(res, 404, { error: 'File not found' });
    }

    let data;
    try {
      data = await readFile(file);
    } catch {
      return send(res, 404, { error: 'File not found' });
    }

    res.writeHead(200, {
      'Content-Type': MIME_TYPES[path.extname(file)] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    res.end(data);
  } catch (err) {
    const status = err instanceof HttpError ? err.status : 500;
    send(res, status, { error: err.message || 'Server error' });
  }
}

export const server = http.createServer(handleRequest);

const port = Number(process.env.PORT) || 5173;
const host = process.env.HOST || '127.0.0.1';

if (process.env.NO_LISTEN !== '1') {
  server.listen(port, host, () => {
    console.log(`Lala Store demo: http://${host}:${port}`);
  });
}
