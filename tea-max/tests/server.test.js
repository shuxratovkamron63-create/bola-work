import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { Readable } from 'node:stream';

const tempRoot = await mkdtemp(path.join(os.tmpdir(), 'tea-max-test-'));
const dataDir = path.join(tempRoot, 'data');
const uploadsDir = path.join(tempRoot, 'uploads');

process.env.NO_LISTEN = '1';
process.env.TEA_MAX_DATA_DIR = dataDir;
process.env.TEA_MAX_UPLOADS_DIR = uploadsDir;

const { handleRequest } = await import('../server.js');
const adminKey = (await readFile(path.join(dataDir, 'admin.key'), 'utf8')).trim();

test.after(async () => {
  await rm(tempRoot, { recursive: true, force: true });
});

async function request(urlPath, { method = 'GET', headers = {}, body } = {}) {
  const payload =
    body === undefined
      ? []
      : [Buffer.isBuffer(body) ? body : Buffer.from(String(body), 'utf8')];

  const req = Readable.from(payload);
  req.method = method;
  req.url = urlPath;
  req.headers = Object.fromEntries(
    Object.entries(headers).map(([key, value]) => [key.toLowerCase(), value])
  );

  let status = 200;
  let responseHeaders = {};
  const chunks = [];

  const res = {
    writeHead(code, hdrs = {}) {
      status = code;
      responseHeaders = Object.fromEntries(
        Object.entries(hdrs).map(([key, value]) => [key.toLowerCase(), value])
      );
    },
    end(chunk) {
      if (chunk !== undefined) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk), 'utf8'));
      }
    },
  };

  await handleRequest(req, res);

  const rawBody = Buffer.concat(chunks);
  return {
    status,
    headers: responseHeaders,
    body: rawBody,
    text: () => rawBody.toString('utf8'),
    json: () => JSON.parse(rawBody.toString('utf8')),
  };
}

test('serves public storefront and admin assets while blocking sensitive files', async () => {
  for (const [route, expectedType] of [
    ['/', 'text/html'],
    ['/admin.html', 'text/html'],
    ['/styles.css', 'text/css'],
    ['/admin.css', 'text/css'],
    ['/app.js', 'text/javascript'],
    ['/admin.js', 'text/javascript'],
    ['/images/body-cream.png', 'image/png'],
  ]) {
    const res = await request(route);
    assert.equal(res.status, 200, `Expected 200 for ${route}`);
    assert.match(String(res.headers['content-type'] || ''), new RegExp(expectedType));
  }

  for (const sensitive of [
    '/data/admin.key',
    '/data/store.json',
    '/server.js',
    '/package.json',
    '/README.md',
    '/../package.json',
  ]) {
    const res = await request(sensitive);
    assert.ok(
      res.status === 404 || res.status === 403,
      `Sensitive path ${sensitive} should not be served (got ${res.status})`
    );
  }

  const malformed = await request('/%ZZ');
  assert.equal(malformed.status, 400);
});

test('handles public health, products, reviews, and applications endpoints', async () => {
  const health = await request('/api/health');
  assert.equal(health.status, 200);
  assert.deepEqual(health.json(), { ok: true });

  const listRes = await request('/api/products');
  assert.equal(listRes.status, 200);
  const listData = listRes.json();
  assert.equal(listData.products.length, 4);

  const singleRes = await request('/api/products/32978459390');
  assert.equal(singleRes.status, 200);
  assert.equal(singleRes.json().product.id, '32978459390');

  const missingRes = await request('/api/products/does-not-exist');
  assert.equal(missingRes.status, 404);

  const badJson = await request('/api/reviews', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{invalid-json',
  });
  assert.equal(badJson.status, 400);

  const badReview = await request('/api/reviews', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId: '32978459390', name: '', text: '' }),
  });
  assert.equal(badReview.status, 400);

  const reviewRes = await request('/api/reviews', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      productId: '32978459390',
      name: 'Алиса',
      text: 'Очень мягкий хлопок!',
    }),
  });
  assert.equal(reviewRes.status, 201);
  const reviewData = reviewRes.json();
  assert.equal(reviewData.review.name, 'Алиса');
  assert.equal(reviewData.product.reviews.length, 1);

  const badApp = await request('/api/applications', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Алиса', phone: '' }),
  });
  assert.equal(badApp.status, 400);

  const appRes = await request('/api/applications', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Алиса',
      phone: '+7 900 111-22-33',
      message: 'Подскажите размер',
    }),
  });
  assert.equal(appRes.status, 201);
  assert.equal(appRes.json().application.name, 'Алиса');
});

test('enforces admin authentication and supports CRUD + image uploads', async () => {
  const unauth = await request('/api/admin/products');
  assert.equal(unauth.status, 401);

  const wrongLogin = await request('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password: 'wrong-password' }),
  });
  assert.equal(wrongLogin.status, 401);

  const loginRes = await request('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password: adminKey }),
  });
  assert.equal(loginRes.status, 200);
  const setCookie = Array.isArray(loginRes.headers['set-cookie'])
    ? loginRes.headers['set-cookie'][0]
    : loginRes.headers['set-cookie'];
  const cookie = String(setCookie || '').split(';')[0];
  assert.ok(cookie.startsWith('tea_admin='));

  const sessionRes = await request('/api/admin/session', {
    headers: { Cookie: cookie },
  });
  assert.equal(sessionRes.status, 200);

  const invalidProduct = await request('/api/admin/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookie },
    body: JSON.stringify({ name: 'Боди', article: '100', price: -5 }),
  });
  assert.equal(invalidProduct.status, 400);

  const badUpload = await request('/api/admin/upload', {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain', Cookie: cookie },
    body: 'not-an-image',
  });
  assert.equal(badUpload.status, 415);

  const pngBytes = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const uploadRes = await request('/api/admin/upload', {
    method: 'POST',
    headers: { 'Content-Type': 'image/png', Cookie: cookie },
    body: pngBytes,
  });
  assert.equal(uploadRes.status, 201);
  const { url: uploadedUrl } = uploadRes.json();
  assert.match(uploadedUrl, /^\/uploads\/[a-f0-9]+\.png$/);

  const uploadedGet = await request(uploadedUrl);
  assert.equal(uploadedGet.status, 200);
  assert.equal(uploadedGet.headers['content-type'], 'image/png');
  assert.deepEqual(uploadedGet.body, pngBytes);

  const createRes = await request('/api/admin/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookie },
    body: JSON.stringify({
      id: 'custom-body-1',
      name: 'Боди «Зайчик»',
      article: 'ART-900',
      category: 'Боди',
      price: 490,
      stock: 5,
      sizes: ['74', '80'],
      colors: ['белый'],
      images: [uploadedUrl],
      description: ['Мягкий хлопок'],
    }),
  });
  assert.equal(createRes.status, 201);

  const reviewOnCreated = await request('/api/reviews', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      productId: 'custom-body-1',
      name: 'Мария',
      text: 'Отличное качество',
    }),
  });
  assert.equal(reviewOnCreated.status, 201);

  const updateRes = await request('/api/admin/products/custom-body-1', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Cookie: cookie },
    body: JSON.stringify({
      name: 'Боди «Зайчик» Премиум',
      article: 'ART-900',
      price: 550,
      stock: 10,
      sizes: ['74', '80'],
      images: [uploadedUrl],
    }),
  });
  assert.equal(updateRes.status, 200);
  const updatedData = updateRes.json();
  assert.equal(updatedData.product.name, 'Боди «Зайчик» Премиум');
  assert.equal(updatedData.product.reviews.length, 1);

  const appsRes = await request('/api/admin/applications', {
    headers: { Cookie: cookie },
  });
  assert.equal(appsRes.status, 200);
  assert.equal(appsRes.json().applications.length, 1);

  const deleteRes = await request('/api/admin/products/custom-body-1', {
    method: 'DELETE',
    headers: { Cookie: cookie },
  });
  assert.equal(deleteRes.status, 200);

  const logoutRes = await request('/api/admin/logout', {
    method: 'POST',
    headers: { Cookie: cookie },
  });
  assert.equal(logoutRes.status, 200);

  const afterLogout = await request('/api/admin/session', {
    headers: { Cookie: cookie },
  });
  assert.equal(afterLogout.status, 401);
});
