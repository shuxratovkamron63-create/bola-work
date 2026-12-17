const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const money = (amount, currency = '₽/шт') =>
  `${Number(amount).toLocaleString('ru-RU')} ${currency}`;

const esc = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[char]));

const CART_KEY = 'lala-cart';
const RECENT_KEY = 'lala-recent';

let products = [];
let activeProduct = null;
let activeSize = '';
let activeImage = 0;
let expandedReviews = false;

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
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(body.error || 'Ошибка запроса');
  }
  return body;
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  } catch {
    return [];
  }
}

function setCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  updateCartCount();
}

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.qty, 0);
  $('#cartCount').textContent = count;
  $('#cartCount').style.display = count ? '' : 'none';
}

function toast(text) {
  const node = $('#toast');
  node.textContent = text;
  node.classList.add('show');
  setTimeout(() => node.classList.remove('show'), 2300);
}

function statusText(product) {
  return product.status || ((Number(product.stock) || 0) > 0 ? 'В наличии' : 'Нет в наличии');
}

function card(product) {
  const href = `/?product=${encodeURIComponent(product.id)}`;
  const photo = product.images?.[0] || '/images/body-cream.png';
  return `
    <article class="product-card">
      <a class="card-photo" href="${href}">
        <span class="availability">${esc(statusText(product))}</span>
        <img src="${esc(photo)}" alt="${esc(product.name)}">
      </a>
      <a class="card-title" href="${href}">${esc(product.name)}</a>
      <div class="card-price">${money(product.price, product.currency)}</div>
      <button class="yellow-btn quick-btn" data-quick="${esc(product.id)}" type="button">В КОРЗИНУ</button>
    </article>
  `;
}

function bindCards() {
  $$('[data-quick]').forEach((btn) => {
    btn.onclick = () => addCart(btn.dataset.quick);
  });
  $$('.card-photo, .card-title').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey) return;
      event.preventDefault();
      location.href = link.getAttribute('href');
    });
  });
}

function markViewed(id) {
  let ids = [];
  try {
    ids = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
  } catch {
    ids = [];
  }
  ids = [id, ...ids.filter((item) => item !== id)].slice(0, 6);
  localStorage.setItem(RECENT_KEY, JSON.stringify(ids));
}

function renderRecent() {
  let ids = [];
  try {
    ids = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
  } catch {
    ids = [];
  }
  const seen = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  if (!seen.length) return '';

  return `
    <section class="recent">
      <div class="wrap">
        <h2 class="center-heading">Ранее вы смотрели</h2>
        <div class="product-cards">${seen.slice(0, 6).map(card).join('')}</div>
      </div>
    </section>
  `;
}

function reviewHtml(review) {
  return `
    <article class="review">
      <div class="review-top">
        <strong>${esc(review.name)}</strong>
        <time>${esc(review.date)}</time>
      </div>
      <div>${esc(review.text)}</div>
    </article>
  `;
}

function renderProduct(product, preserveState = false) {
  activeProduct = product;
  if (!preserveState) {
    activeImage = 0;
    expandedReviews = false;
    activeSize = product.sizes?.[0] || '';
  }

  markViewed(product.id);
  document.title = `${product.name} — LALA STORE`;

  const images = product.images?.length ? product.images : ['/images/body-cream.png'];
  const currentImg = images[activeImage] || images[0];
  const recommended = products.filter((item) => item.id !== product.id);
  const textReviews = product.reviews || [];
  const shownReviews = expandedReviews ? textReviews : textReviews.slice(0, 2);

  $('#app').innerHTML = `
    <div class="page-title">${esc(product.category || 'Боди')} <small>92</small></div>
    <div class="breadcrumb">Главная - Каталог - Одежда - ${esc(product.category || 'Боди')} - ${esc(product.name)}</div>

    <div class="product-layout">
      <div class="gallery">
        <div class="thumb-rail">
          ${images
            .slice(0, 4)
            .map(
              (src, idx) => `
                <button class="thumb ${idx === activeImage ? 'active' : ''}" data-image="${idx}" type="button">
                  <img src="${esc(src)}" alt="${esc(product.name)} фото ${idx + 1}">
                </button>
              `
            )
            .join('')}
          ${
            images.length > 2
              ? '<button class="thumb-nav up" data-thumb-step="-1" type="button">⌃</button><button class="thumb-nav down" data-thumb-step="1" type="button">⌄</button>'
              : ''
          }
        </div>
        <div class="hero-image">
          <img id="heroImage" src="${esc(currentImg)}" alt="${esc(product.name)}">
        </div>
      </div>

      <h1 class="mobile-product-title">${esc(product.name)} <span class="stock">${esc(statusText(product))}</span></h1>

      <div class="product-info">
        <h1>${esc(product.name)} <span class="stock">${esc(statusText(product))}</span></h1>
        <div class="article">Код товара: ${esc(product.article || product.id)}</div>
        <div class="price-line">
          <div class="price">${money(product.price, product.currency)}</div>
          <button class="yellow-btn" id="addToCart" type="button">В КОРЗИНУ</button>
        </div>
        <div class="size-pick">
          <span>Размер:</span>
          ${(product.sizes || [])
            .map(
              (size) => `
                <button class="size ${size === activeSize ? 'active' : ''}" data-size="${esc(size)}" type="button">${esc(size)}</button>
              `
            )
            .join('')}
        </div>
        <div class="delivery">
          <div class="delivery-item">
            <span class="delivery-icon" aria-hidden="true">
              <svg viewBox="0 0 48 48">
                <path d="M5 28h24V13H5zM29 19h8l7 8v9H29zM12 39a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm24 0a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/>
                <path d="M3 34h5m14 0h7m14 0h2"/>
              </svg>
            </span>
            <div>
              <b>Доставка в Краснодар</b>
              <span>Самовывоз — бесплатно</span>
              <a href="#" id="deliveryLink">Рассчитать доставку</a>
            </div>
          </div>
          <div class="delivery-item">
            <span class="delivery-icon" aria-hidden="true">
              <svg viewBox="0 0 48 48">
                <path d="M24 5v38M12 12h24M12 36h24M17 12c0 6 3 10 7 12-4 2-7 6-7 12m14-24c0 6-3 10-7 12 4 2 7 6 7 12"/>
              </svg>
            </span>
            <div>
              <b>Самовывоз сегодня - бесплатно</b>
              <span>Доставка завтра - 370</span>
            </div>
          </div>
        </div>
        <p class="price-note">Цена действительна только для интернет-магазина и может отличаться от цен в розничных магазинах</p>
      </div>
    </div>

    <section class="details-reviews">
      <div class="description">
        <h2 class="section-heading">Описание</h2>
        ${(product.description || []).map((text) => `<p>${esc(text)}</p>`).join('')}
      </div>
      <div class="reviews">
        <h2 class="section-heading">Отзывы</h2>
        ${
          textReviews.length
            ? `<div class="review-list">${shownReviews.map(reviewHtml).join('')}</div>${
                textReviews.length > 2
                  ? `<button class="review-more" id="showReviews" type="button">${
                      expandedReviews ? 'Свернуть' : 'Показать все отзывы'
                    }</button>`
                  : ''
              }`
            : '<p class="review-empty">У данного товара нет отзывов. Станьте первым, кто оставит отзыв об этом товаре!</p>'
        }
        <button class="yellow-btn review-btn" id="openReview" type="button">ОСТАВИТЬ ОТЗЫВ</button>
      </div>
    </section>

    <section class="catalog-strip">
      <div class="wrap">
        <h2 class="center-heading">Рекомендуем</h2>
        <div class="product-cards">${recommended.map(card).join('')}</div>
      </div>
    </section>

    <section class="consult">
      <h2>Нужна<br class="mobile-only"> консультация?</h2>
      <p>Наши специалисты ответят на любой<br class="mobile-only"> интересующий вопрос</p>
      <button class="yellow-btn" id="askQuestion" type="button">ЗАДАТЬ ВОПРОС</button>
    </section>

    ${renderRecent()}
  `;

  bindCards();

  $$('[data-image]').forEach((btn) => {
    btn.onclick = () => {
      activeImage = Number(btn.dataset.image);
      $('#heroImage').src = images[activeImage];
      $$('[data-image]').forEach((item) => item.classList.toggle('active', item === btn));
    };
  });

  $$('[data-size]').forEach((btn) => {
    btn.onclick = () => {
      activeSize = btn.dataset.size;
      $$('[data-size]').forEach((item) => item.classList.toggle('active', item === btn));
    };
  });

  $$('[data-thumb-step]').forEach((btn) => {
    btn.onclick = () => {
      activeImage = (activeImage + Number(btn.dataset.thumbStep) + images.length) % images.length;
      $('#heroImage').src = images[activeImage];
      $$('[data-image]').forEach((item) =>
        item.classList.toggle('active', Number(item.dataset.image) === activeImage)
      );
    };
  });

  $('#addToCart').onclick = () => addCart(product.id);
  $('#openReview').onclick = () => openReview(product);
  $('#askQuestion').onclick = () => openQuestion();
  $('#deliveryLink').onclick = (event) => {
    event.preventDefault();
    openQuestion('Рассчитать доставку');
  };
  $('#showReviews')?.addEventListener('click', () => {
    expandedReviews = !expandedReviews;
    renderProduct(product, true);
    document.querySelector('.reviews')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  });
}

function addCart(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;

  if (id === activeProduct?.id && activeProduct.sizes?.length && !activeSize) {
    toast('Выберите размер');
    return;
  }

  const size = id === activeProduct?.id ? activeSize : product.sizes?.[0] || '';
  const items = getCart();
  const existing = items.find((item) => item.id === id && item.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    items.push({ id, size, qty: 1 });
  }
  setCart(items);
  toast('Добавлено в корзину');
}

function escModal(event) {
  if (event.key === 'Escape') {
    closeModal();
  }
}

function closeModal() {
  document.removeEventListener('keydown', escModal);
  $('#modalRoot').innerHTML = '';
}

function showModal(html) {
  closeModal();
  $('#modalRoot').innerHTML = `
    <div class="modal-backdrop" data-backdrop>
      <section class="modal" role="dialog" aria-modal="true">
        ${html}
        <button class="modal-close" aria-label="Закрыть" type="button">×</button>
      </section>
    </div>
  `;
  $('.modal-close').onclick = closeModal;
  $('.modal-backdrop').onclick = (event) => {
    if (event.target.matches('[data-backdrop]')) closeModal();
  };
  document.addEventListener('keydown', escModal);
}

function openReview(product) {
  showModal(`
    <h2>Оставить отзыв</h2>
    <img class="modal-product-image" src="${esc(product.images?.[0] || '')}" alt="${esc(product.name)}">
    <div class="modal-product-name">${esc(product.name)}</div>
    <form id="reviewForm">
      <input name="name" placeholder="Ваше имя" maxlength="80" required>
      <textarea name="text" placeholder="Текст вашего отзыва" maxlength="2500" required></textarea>
      <button class="yellow-btn" type="submit">ОТПРАВИТЬ</button>
    </form>
  `);

  $('#reviewForm').onsubmit = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      const data = await api('/api/reviews', {
        method: 'POST',
        body: JSON.stringify({
          productId: product.id,
          name: form.get('name'),
          text: form.get('text'),
        }),
      });
      product.reviews = data.product.reviews;
      products = products.map((item) => (item.id === product.id ? data.product : item));
      closeModal();
      renderProduct(data.product, true);
      document.querySelector('.reviews')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      toast('Спасибо, отзыв добавлен');
    } catch (err) {
      toast(err.message);
    }
  };
}

function openQuestion(title = 'Задать вопрос') {
  showModal(`
    <h2>${esc(title)}</h2>
    <p class="modal-note">Оставьте контакты — специалист свяжется с вами.</p>
    <form id="questionForm">
      <input name="name" placeholder="Ваше имя" required>
      <input name="phone" placeholder="Телефон" inputmode="tel" required>
      <textarea name="message" placeholder="Ваш вопрос"></textarea>
      <button class="yellow-btn" type="submit">ОТПРАВИТЬ</button>
    </form>
  `);

  $('#questionForm').onsubmit = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      await api('/api/applications', {
        method: 'POST',
        body: JSON.stringify({
          name: form.get('name'),
          phone: form.get('phone'),
          message: form.get('message'),
        }),
      });
      closeModal();
      toast('Заявка отправлена');
    } catch (err) {
      toast(err.message);
    }
  };
}

function renderCatalog() {
  document.title = 'Каталог — LALA STORE';
  const categories = [...new Set(products.map((product) => product.category || 'Боди'))];

  $('#app').innerHTML = `
    <div class="page-title">Боди <small>${products.length}</small></div>
    <div class="catalog-toolbar">
      <button id="filterToggle" class="filter-toggle" type="button">
        <span aria-hidden="true">☷</span> Фильтры
      </button>
      <div class="view-switch">
        <button class="view-mode active" data-view="grid" aria-label="Сетка" type="button">▦</button>
        <button class="view-mode" data-view="list" aria-label="Список" type="button">☷</button>
      </div>
    </div>
    <div class="catalog-filters" id="catalogFilters">
      <label>Категория
        <select id="categoryFilter">
          <option value="">Все категории</option>
          ${categories.map((cat) => `<option>${esc(cat)}</option>`).join('')}
        </select>
      </label>
      <label>Сортировка
        <select id="sortFilter">
          <option value="default">Сначала популярные</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
          <option value="name">По названию</option>
        </select>
      </label>
      <label>Наличие
        <select id="stockFilter">
          <option value="">Любое</option>
          <option value="yes">В наличии</option>
          <option value="no">Нет в наличии</option>
        </select>
      </label>
    </div>
    <div id="catalogProducts" class="product-cards catalog-grid"></div>
    <p id="catalogEmpty" class="review-empty" hidden>По вашему запросу товары не найдены.</p>
  `;

  const grid = $('#catalogProducts');

  function update() {
    let list = [...products];
    const query = new URLSearchParams(location.search).get('q')?.toLowerCase() || '';
    if (query) {
      list = list.filter((product) =>
        `${product.name} ${product.article} ${product.category}`.toLowerCase().includes(query)
      );
    }

    const category = $('#categoryFilter').value;
    const stock = $('#stockFilter').value;
    const sort = $('#sortFilter').value;

    if (category) {
      list = list.filter((product) => (product.category || 'Боди') === category);
    }
    if (stock === 'yes') {
      list = list.filter((product) => Number(product.stock) > 0);
    }
    if (stock === 'no') {
      list = list.filter((product) => Number(product.stock) <= 0);
    }
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name, 'ru'));

    grid.innerHTML = list.map(card).join('');
    $('#catalogEmpty').hidden = Boolean(list.length);
    bindCards();
  }

  ['categoryFilter', 'stockFilter', 'sortFilter'].forEach((id) => {
    $(`#${id}`).onchange = update;
  });
  $('#filterToggle').onclick = () => $('#catalogFilters').classList.toggle('open');
  $$('[data-view]').forEach((btn) => {
    btn.onclick = () => {
      $$('[data-view]').forEach((item) => item.classList.toggle('active', item === btn));
      grid.classList.toggle('list-view', btn.dataset.view === 'list');
    };
  });

  update();
}

function renderCollection() {
  document.title = 'Готовая подборка — LALA STORE';
  const chosen = products.slice(0, 4);

  $('#app').innerHTML = `
    <div class="breadcrumb">Главная - Подборки - Летняя коллекция для малышей</div>
    <section class="collection-hero">
      <img src="/images/body-cream.png" alt="Летняя коллекция LALA STORE">
      <div class="collection-copy">
        <span class="article">ПОДБОРКА LALA STORE</span>
        <h1>Готовые образы<br>для малышей</h1>
        <p>Лёгкие хлопковые боди для тёплых дней. Собрали удобные модели и нежные оттенки в одной подборке.</p>
        <a class="yellow-btn" href="#lookProducts" style="display:grid;place-items:center;max-width:230px">СМОТРЕТЬ ПОДБОРКУ</a>
      </div>
    </section>

    <section id="lookProducts" class="collection-products">
      <h2 class="section-heading">Товары look’а</h2>
      <div class="product-cards">${chosen.map(card).join('')}</div>
    </section>

    <section class="application-inline">
      <h2 class="section-heading">Оформите заявку на сайте</h2>
      <p>Оставьте контакты, и мы поможем собрать ваш образ.</p>
      <form id="lookForm">
        <input name="name" placeholder="Ваше имя" required>
        <input name="phone" placeholder="Телефон" required>
        <button class="yellow-btn" type="submit">ОСТАВИТЬ ЗАЯВКУ</button>
      </form>
    </section>

    ${renderRecent()}
  `;

  bindCards();

  $('#lookForm').onsubmit = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      await api('/api/applications', {
        method: 'POST',
        body: JSON.stringify({
          name: form.get('name'),
          phone: form.get('phone'),
          message: 'Заявка из подборки: летняя коллекция',
        }),
      });
      event.currentTarget.reset();
      toast('Заявка отправлена');
    } catch (err) {
      toast(err.message);
    }
  };
}

async function start() {
  updateCartCount();
  const data = await api('/api/products');
  products = data.products;

  const params = new URLSearchParams(location.search);
  if (params.has('look')) return renderCollection();
  if (!params.has('product') || params.has('catalog')) return renderCatalog();

  const id = params.get('product');
  const product =
    products.find((item) => item.id === id) ||
    (await api(`/api/products/${encodeURIComponent(id)}`).then((res) => res.product));

  if (!products.some((item) => item.id === product.id)) {
    products.push(product);
  }
  renderProduct(product);
}

$('#cartBtn').onclick = $('#bottomCart').onclick = (event) => {
  event.preventDefault();
  const lines = getCart()
    .map((item) => {
      const product = products.find((p) => p.id === item.id);
      if (!product) return '';
      return item.size
        ? `${product.name} · ${item.size} · ${item.qty} шт.`
        : `${product.name} · ${item.qty} шт.`;
    })
    .filter(Boolean);
  toast(lines.length ? `Корзина: ${lines.slice(0, 2).join(' | ')}` : 'Корзина пуста');
};

$('#searchToggle').onclick = () => $('.search').classList.toggle('open');
$('#searchBtn').onclick = () => {
  const query = $('#searchInput').value.trim();
  location.href = query ? `/?catalog=1&q=${encodeURIComponent(query)}` : '/?catalog=1';
};
$('#searchInput').onkeydown = (event) => {
  if (event.key === 'Enter') $('#searchBtn').click();
};
$('#favoriteBtn').onclick = () => toast('Добавьте товары в избранное из каталога');
$('#accountBtn').onclick = () => toast('Вход в личный кабинет скоро будет доступен');
$('#menuBtn').onclick = () => {
  location.href = '/?catalog=1';
};
$$('.mobile-bottom a:first-child').forEach((link) => {
  link.href = '/?catalog=1';
});

start().catch((err) => {
  $('#app').innerHTML = `<p class="review-empty">Не удалось загрузить каталог: ${esc(err.message)}</p>`;
});
