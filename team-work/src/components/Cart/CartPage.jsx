import React, { useState } from 'react';
import {
  ShoppingBag,
  ShoppingCart,
  Minus,
  Plus,
  X,
  Check,
  Trash2,
  Zap,
  Clock,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext.jsx';
import { ProductCard } from '../ProductCard/ProductCard.jsx';
import { CheckoutModal } from './CheckoutModal.jsx';
import { QuickOrderModal } from './QuickOrderModal.jsx';

const money = (n) => `${Number(n || 0).toLocaleString('ru-RU')} ₽`;

function plural(n, one, few, many) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

const CART_CSS = `
.lala-cart { width: 100%; }
.lala-cart__head {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 20px;
  padding-bottom: 14px;
  border-bottom: 1px solid #eef0f4;
}
.lala-cart__title { margin: 0; font-size: 24px; font-weight: 700; color: #222533; }
.lala-cart__count { font-size: 13px; font-weight: 600; color: #8c92a2; }
.lala-cart__layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 24px;
  align-items: start;
}
.lala-cart__list-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid #eef0f4;
  margin-bottom: 4px;
}
.lala-cart__select-all {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
  font-weight: 600;
  color: #2c3040;
  cursor: pointer;
  user-select: none;
}
.lala-cart__clear {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: none;
  background: transparent;
  color: #8c92a2;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  padding: 4px;
}
.lala-cart__clear:hover { color: #eb5757; }
.lala-cart__row {
  display: grid;
  grid-template-columns: 22px 92px minmax(0, 1fr) auto;
  gap: 14px;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid #f1f2f6;
}
.lala-cart__row.is-unselected { opacity: 0.62; }
.lala-cart__thumb {
  width: 92px;
  height: 92px;
  border-radius: 10px;
  overflow: hidden;
  background: #eef0f4;
  flex-shrink: 0;
}
.lala-cart__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.lala-cart__info { min-width: 0; }
.lala-cart__name {
  margin: 0 0 4px;
  font-size: 14px;
  font-weight: 600;
  color: #222533;
  line-height: 1.35;
}
.lala-cart__meta {
  font-size: 12px;
  color: #8c92a2;
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  margin-bottom: 8px;
}
.lala-cart__status { color: #4caf50; font-weight: 600; }
.lala-cart__quick {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: none;
  background: transparent;
  color: #2c3040;
  font-size: 12px;
  font-weight: 600;
  padding: 0;
  cursor: pointer;
  text-decoration: underline;
  text-decoration-color: #d8dbe4;
  text-underline-offset: 3px;
}
.lala-cart__quick:hover { color: #b8860b; }
.lala-cart__side {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
  text-align: right;
}
.lala-cart__price { font-size: 16px; font-weight: 700; color: #1f222e; white-space: nowrap; }
.lala-cart__line-total { font-size: 12px; color: #8c92a2; white-space: nowrap; }
.lala-cart__qty {
  display: inline-flex;
  align-items: center;
  border: 1px solid #e1e4ec;
  border-radius: 999px;
  overflow: hidden;
  background: #fff;
}
.lala-cart__qty button {
  border: none;
  background: transparent;
  width: 30px;
  height: 30px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #2c3040;
  cursor: pointer;
}
.lala-cart__qty button:hover { background: #f5f6f9; }
.lala-cart__qty span { min-width: 26px; text-align: center; font-size: 13px; font-weight: 600; color: #222533; }
.lala-cart__remove {
  border: none;
  background: transparent;
  color: #b4bac8;
  padding: 2px;
  cursor: pointer;
  line-height: 0;
}
.lala-cart__remove:hover { color: #eb5757; }
.lala-cart__summary {
  position: sticky;
  top: 16px;
  border: 1px solid #e6e8f0;
  border-radius: 14px;
  padding: 20px;
  background: #fff;
  box-shadow: 0 10px 26px rgba(34, 38, 54, 0.06);
}
.lala-cart__summary-title { margin: 0 0 14px; font-size: 17px; font-weight: 700; color: #222533; }
.lala-cart__summary-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13.5px;
  color: #6b7182;
  padding: 6px 0;
}
.lala-cart__summary-row strong { color: #222533; }
.lala-cart__summary-total {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  border-top: 1px solid #eef0f4;
  margin-top: 10px;
  padding-top: 14px;
}
.lala-cart__summary-total span { font-size: 14px; font-weight: 600; color: #222533; }
.lala-cart__summary-total strong { font-size: 24px; font-weight: 800; color: #222533; }
.lala-cart__checkout {
  width: 100%;
  margin-top: 16px;
  border: none;
  border-radius: 999px;
  background: #ffd24d;
  color: #222533;
  font-size: 14px;
  font-weight: 800;
  padding: 13px 18px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
.lala-cart__checkout:hover:not(:disabled) { background: #f5c332; }
.lala-cart__checkout:disabled { background: #e5e7ec; color: #8f95a5; cursor: not-allowed; }
.lala-cart__hint { margin: 10px 0 0; font-size: 11.5px; color: #9aa0ae; text-align: center; line-height: 1.4; }
.lala-cart__empty {
  background: #f8f9fb;
  border: 1px dashed #dce0ea;
  border-radius: 14px;
  padding: 56px 20px;
  text-align: center;
}
.lala-cart__empty-icon {
  width: 70px; height: 70px; border-radius: 50%;
  background: #fff4cc; color: #222533;
  display: inline-flex; align-items: center; justify-content: center; margin-bottom: 14px;
}
.lala-cart__empty h2 { margin: 0 0 8px; font-size: 18px; color: #222533; }
.lala-cart__empty p { margin: 0 auto 20px; max-width: 420px; font-size: 13.5px; color: #6b7182; line-height: 1.5; }
.lala-cart__empty-btn {
  border: none; border-radius: 999px; background: #ffd24d; color: #222533;
  font-size: 13.5px; font-weight: 700; padding: 11px 24px; cursor: pointer;
}
.lala-cart__empty-btn:hover { background: #f5c332; }
.lala-cart__recent { margin-top: 40px; }
.lala-cart__recent-head {
  display: flex; align-items: center; gap: 8px; margin-bottom: 16px;
  font-size: 19px; font-weight: 700; color: #222533;
}
.lala-cart__recent-head svg { color: #8c92a2; }
.lala-cart__recent-grid {
  display: grid; gap: 14px; grid-template-columns: repeat(4, minmax(0, 1fr));
}
.lala-cart__notice {
  display: flex; align-items: center; gap: 10px;
  background: #eefbf0; border: 1px solid #cdeed4; color: #2f7a3f;
  border-radius: 10px; padding: 12px 16px; font-size: 13px; font-weight: 600;
  margin-bottom: 18px;
}
@media (max-width: 960px) {
  .lala-cart__layout { grid-template-columns: 1fr; }
  .lala-cart__summary { position: static; }
  .lala-cart__recent-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (max-width: 640px) {
  .lala-cart__title { font-size: 20px; }
  .lala-cart__row {
    grid-template-columns: 22px 72px minmax(0, 1fr);
    grid-template-areas: "check thumb info" ". thumb side";
    gap: 10px 12px;
    align-items: flex-start;
  }
  .lala-cart__row > input[type="checkbox"] { grid-area: check; margin-top: 26px; }
  .lala-cart__thumb { grid-area: thumb; width: 72px; height: 72px; }
  .lala-cart__info { grid-area: info; }
  .lala-cart__side { grid-area: side; flex-direction: row; align-items: center; justify-content: space-between; width: 100%; }
  .lala-cart__recent-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
}
`;

if (typeof document !== 'undefined' && !document.getElementById('lala-cart-style')) {
  const style = document.createElement('style');
  style.id = 'lala-cart-style';
  style.textContent = CART_CSS;
  document.head.appendChild(style);
}

const CART_FALLBACK_GRID_CSS = `
.lala-products-grid{display:grid;gap:14px}
.lala-products-grid--grid-5{grid-template-columns:repeat(5,minmax(0,1fr))}
@media(max-width:1200px){.lala-products-grid--grid-5{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:960px){.lala-products-grid--grid-5{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:640px){.lala-products-grid--grid-5{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}}
`;

if (typeof document !== 'undefined' && !document.getElementById('lala-catalog-shared-style')) {
  const shared = document.createElement('style');
  shared.id = 'lala-catalog-shared-style';
  shared.textContent = CART_FALLBACK_GRID_CSS;
  document.head.appendChild(shared);
}

export function CartPage({ onGoToCatalog }) {
  const {
    cartItems,
    cartCount,
    selectedCartItems,
    selectedCartCount,
    cartTotal,
    allCartSelected,
    recentlyViewedProducts,
    changeCartQuantity,
    toggleCartSelected,
    setAllCartSelected,
    removeFromCart,
    clearCart,
    removeManyFromCart,
  } = useStore();

  const [checkoutItems, setCheckoutItems] = useState(null);
  const [quickOrderProduct, setQuickOrderProduct] = useState(null);
  const [notice, setNotice] = useState(null);

  const handleCheckout = () => {
    if (selectedCartItems.length === 0) return;
    setNotice(null);
    setCheckoutItems(selectedCartItems);
  };

  const handleOrderCompleted = (order) => {
    setNotice(`Заказ #${order.id} успешно оформлен на сумму ${money(order.total)}.`);
  };

  const itemsWord = (n) => plural(n, 'товар', 'товара', 'товаров');

  return (
    <section className="lala-cart">
      <div className="lala-cart__head">
        <h1 className="lala-cart__title">Корзина</h1>
        <span className="lala-cart__count">
          {cartCount} {itemsWord(cartCount)}
        </span>
      </div>

      {notice && (
        <div className="lala-cart__notice" role="status">
          <Check size={18} strokeWidth={2.5} />
          <span>{notice}</span>
        </div>
      )}

      {cartItems.length === 0 ? (
        <div className="lala-cart__empty">
          <div className="lala-cart__empty-icon">
            <ShoppingBag size={34} strokeWidth={1.6} />
          </div>
          <h2>В корзине пока пусто</h2>
          <p>
            Найдите нужные модели в каталоге и нажмите «В корзину» — они появятся
            здесь, а счётчик в шапке покажет количество.
          </p>
          {onGoToCatalog && (
            <button type="button" className="lala-cart__empty-btn" onClick={onGoToCatalog}>
              Перейти в каталог
            </button>
          )}
        </div>
      ) : (
        <div className="lala-cart__layout">
          <div className="lala-cart__list">
            <div className="lala-cart__list-head">
              <label className="lala-cart__select-all">
                <input
                  type="checkbox"
                  checked={allCartSelected}
                  onChange={(e) => setAllCartSelected(e.target.checked)}
                  style={{ accentColor: '#ffd24d', width: 17, height: 17 }}
                />
                <span>Выбрать всё</span>
              </label>
              <button type="button" className="lala-cart__clear" onClick={clearCart}>
                <Trash2 size={15} />
                <span>Очистить корзину</span>
              </button>
            </div>

            {cartItems.map((item) => (
              <div
                key={item.id}
                className={`lala-cart__row ${item.selected ? '' : 'is-unselected'}`}
              >
                <input
                  type="checkbox"
                  checked={item.selected}
                  onChange={() => toggleCartSelected(item.id)}
                  aria-label={`Выбрать ${item.name}`}
                  style={{ accentColor: '#ffd24d', width: 18, height: 18 }}
                />

                <div className="lala-cart__thumb">
                  <img src={item.image} alt={item.name} loading="lazy" />
                </div>

                <div className="lala-cart__info">
                  <h3 className="lala-cart__name">{item.name}</h3>
                  <div className="lala-cart__meta">
                    <span className="lala-cart__status">{item.status}</span>
                    {item.color && <span>Цвет: {item.color}</span>}
                    {item.sizes && item.sizes.length > 0 && (
                      <span>Размеры: {item.sizes.join(', ')}</span>
                    )}
                  </div>
                  <button
                    type="button"
                    className="lala-cart__quick"
                    onClick={() => setQuickOrderProduct(item)}
                  >
                    <Zap size={13} />
                    Купить в 1 клик
                  </button>
                </div>

                <div className="lala-cart__side">
                  <div className="lala-cart__price">{money(item.price * item.quantity)}</div>
                  <div className="lala-cart__line-total">
                    {money(item.price)} × {item.quantity}
                  </div>
                  <div className="lala-cart__qty">
                    <button
                      type="button"
                      onClick={() => changeCartQuantity(item.id, -1)}
                      aria-label="Уменьшить количество"
                      disabled={item.quantity <= 1}
                    >
                      <Minus size={14} />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => changeCartQuantity(item.id, 1)}
                      aria-label="Увеличить количество"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button
                    type="button"
                    className="lala-cart__remove"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Удалить ${item.name}`}
                    title="Удалить"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="lala-cart__summary">
            <h2 className="lala-cart__summary-title">Итого</h2>
            <div className="lala-cart__summary-row">
              <span>Выбрано товаров</span>
              <strong>
                {selectedCartCount} {itemsWord(selectedCartCount)}
              </strong>
            </div>
            <div className="lala-cart__summary-row">
              <span>Стоимость товаров</span>
              <strong>{money(cartTotal)}</strong>
            </div>
            <div className="lala-cart__summary-total">
              <span>К оплате</span>
              <strong>{money(cartTotal)}</strong>
            </div>
            <button
              type="button"
              className="lala-cart__checkout"
              onClick={handleCheckout}
              disabled={selectedCartItems.length === 0}
            >
              <ShoppingCart size={17} />
              Оформить заказ
            </button>
            <p className="lala-cart__hint">
              Отметьте галочками товары для заказа. Доставка рассчитывается на
              следующем шаге.
            </p>
          </aside>
        </div>
      )}

      {recentlyViewedProducts.length > 0 && (
        <div className="lala-cart__recent">
          <h2 className="lala-cart__recent-head">
            <Clock size={20} />
            Ранее вы смотрели
          </h2>
          <div className="lala-products-grid lala-products-grid--grid-5">
            {recentlyViewedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}

      {checkoutItems && (
        <CheckoutModal
          items={checkoutItems}
          onClose={() => setCheckoutItems(null)}
          onCompleted={handleOrderCompleted}
          onAfterRemove={removeManyFromCart}
        />
      )}

      {quickOrderProduct && (
        <QuickOrderModal
          product={quickOrderProduct}
          onClose={() => setQuickOrderProduct(null)}
          onCompleted={(order) => {
            setQuickOrderProduct(null);
            setNotice(`Быстрый заказ #${order.id} принят на сумму ${money(order.total)}.`);
          }}
        />
      )}
    </section>
  );
}

export default CartPage;
