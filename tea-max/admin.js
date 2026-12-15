const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

let products = [];

async function api(path, opts = {}) {
  const response = await fetch(path, {
    credentials: 'same-origin',
    ...opts,
    headers: {
      ...(opts.body && typeof opts.body === 'string'
        ? { 'Content-Type': 'application/json' }
        : {}),
      ...(opts.headers || {}),
    },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || 'Ошибка');
  }
  return data;
}

function toast(text) {
  const node = $('#adminToast');
  node.textContent = text;
  node.classList.add('show');
  setTimeout(() => node.classList.remove('show'), 2200);
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[char]));
}

function parseLines(text) {
  return [...new Set(text.split('\n').map((line) => line.trim()).filter(Boolean))];
}

function previewImages() {
  const urls = parseLines($('#productForm').elements.images.value);
  $('#imagePreview').innerHTML = urls
    .map((url) => `<img src="${escapeHtml(url)}" alt="Предпросмотр">`)
    .join('');
}

async function load() {
  const [productsData, applicationsData] = await Promise.all([
    api('/api/admin/products'),
    api('/api/admin/applications'),
  ]);

  products = productsData.products;

  $('#productList').innerHTML =
    products
      .map(
        (product) => `
          <article class="admin-product">
            <img src="${escapeHtml(product.images?.[0] || '')}" alt="">
            <div>
              <b>${escapeHtml(product.name)}</b>
              <small>Артикул ${escapeHtml(product.article)} · ${Number(product.price).toLocaleString('ru-RU')} ₽ · ${escapeHtml(product.status)}</small>
            </div>
            <div class="admin-row-actions">
              <button type="button" data-edit="${escapeHtml(product.id)}">Изменить</button>
              <button type="button" class="delete" data-delete="${escapeHtml(product.id)}">Удалить</button>
            </div>
          </article>
        `
      )
      .join('') || '<p>Товаров пока нет.</p>';

  $$('[data-edit]').forEach((btn) => {
    btn.onclick = () => editProduct(btn.dataset.edit);
  });
  $$('[data-delete]').forEach((btn) => {
    btn.onclick = () => removeProduct(btn.dataset.delete);
  });

  $('#applicationList').innerHTML =
    applicationsData.applications
      .map(
        (item) => `
          <div class="application-row">
            <b>${escapeHtml(item.name)} · ${escapeHtml(item.phone)}</b>
            <small>${escapeHtml(item.message)} · ${new Date(item.createdAt).toLocaleString('ru-RU')}</small>
          </div>
        `
      )
      .join('') || '<p>Новых заявок пока нет.</p>';
}

function editProduct(id) {
  const product = products.find((item) => item.id === id);
  const form = $('#productForm');
  if (!product) return;

  form.elements.id.value = product.id;
  form.elements.name.value = product.name;
  form.elements.article.value = product.article;
  form.elements.category.value = product.category || '';
  form.elements.price.value = product.price;
  form.elements.sizes.value = (product.sizes || []).join(', ');
  form.elements.colors.value = (product.colors || []).join(', ');
  form.elements.stock.value = product.stock || 0;
  form.elements.status.value = product.status || 'В наличии';
  form.elements.description.value = (product.description || []).join('\n');
  form.elements.images.value = (product.images || []).join('\n');

  previewImages();
  $('#formHeading').textContent = 'Изменить товар';
  $('#formError').textContent = '';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function clearForm() {
  const form = $('#productForm');
  form.reset();
  form.elements.id.value = '';
  form.elements.category.value = 'Боди';
  form.elements.stock.value = '0';
  form.elements.images.value = '';
  $('#formHeading').textContent = 'Новый товар';
  previewImages();
  $('#formError').textContent = '';
}

async function removeProduct(id) {
  if (!confirm('Удалить этот товар?')) return;
  try {
    await api(`/api/admin/products/${encodeURIComponent(id)}`, { method: 'DELETE' });
    await load();
    toast('Товар удалён');
  } catch (err) {
    toast(err.message);
  }
}

$('#loginForm').onsubmit = async (event) => {
  event.preventDefault();
  $('#loginError').textContent = '';
  try {
    await api('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({
        password: new FormData(event.currentTarget).get('password'),
      }),
    });
    $('#adminLogin').hidden = true;
    $('#adminApp').hidden = false;
    $('#adminLogout').hidden = false;
    await load();
  } catch (err) {
    $('#loginError').textContent = err.message;
  }
};

$('#adminLogout').onclick = async () => {
  await api('/api/admin/logout', { method: 'POST' });
  location.reload();
};

$('#imageUpload').onchange = async (event) => {
  $('#formError').textContent = '';
  const textarea = $('#productForm').elements.images;
  const currentUrls = parseLines(textarea.value);

  for (const file of event.target.files) {
    try {
      const data = await api('/api/admin/upload', {
        method: 'POST',
        headers: { 'Content-Type': file.type },
        body: file,
      });
      currentUrls.push(data.url);
    } catch (err) {
      $('#formError').textContent = err.message;
    }
  }

  textarea.value = [...new Set(currentUrls)].join('\n');
  previewImages();
  event.target.value = '';
};

$('#productForm').elements.images.oninput = previewImages;

$('#productForm').onsubmit = async (event) => {
  event.preventDefault();
  $('#formError').textContent = '';
  const f = event.currentTarget.elements;
  const id = f.id.value;

  const payload = {
    name: f.name.value.trim(),
    article: f.article.value.trim(),
    category: f.category.value.trim(),
    price: Number(f.price.value),
    sizes: f.sizes.value.split(',').map((x) => x.trim()).filter(Boolean),
    colors: f.colors.value.split(',').map((x) => x.trim()).filter(Boolean),
    stock: Number(f.stock.value),
    status: f.status.value,
    description: f.description.value.split('\n').map((x) => x.trim()).filter(Boolean),
    images: parseLines(f.images.value),
  };

  try {
    if (id) {
      await api(`/api/admin/products/${encodeURIComponent(id)}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
    } else {
      await api('/api/admin/products', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }
    clearForm();
    await load();
    toast('Товар сохранён');
  } catch (err) {
    $('#formError').textContent = err.message;
  }
};

$('#cancelEdit').onclick = clearForm;
$('#newProduct').onclick = () => {
  clearForm();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

(async () => {
  try {
    await api('/api/admin/session');
    $('#adminLogin').hidden = true;
    $('#adminApp').hidden = false;
    $('#adminLogout').hidden = false;
    await load();
  } catch {
    // User is not authenticated yet; keep login screen visible.
  }
})();
