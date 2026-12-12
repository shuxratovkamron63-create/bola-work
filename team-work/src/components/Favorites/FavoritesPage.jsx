import React, { useMemo, useState } from 'react';
import { Heart, Trash2, Grid3X3, LayoutGrid, List } from 'lucide-react';
import { useStore } from '../../context/StoreContext.jsx';
import { ProductCard } from '../ProductCard/ProductCard.jsx';

const FAVORITES_CSS = `
.lala-favorites {
  width: 100%;
}
.lala-favorites__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
  padding-bottom: 14px;
  border-bottom: 1px solid #eef0f4;
}
.lala-favorites__title-wrap {
  display: flex;
  align-items: baseline;
  gap: 10px;
}
.lala-favorites__title {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: #222533;
}
.lala-favorites__count {
  font-size: 13px;
  font-weight: 600;
  color: #8c92a2;
}
.lala-favorites__actions {
  display: flex;
  align-items: center;
  gap: 14px;
}
.lala-favorites__clear {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 1px solid #e2e5ee;
  background: #ffffff;
  color: #5b6070;
  font-size: 12.5px;
  font-weight: 600;
  padding: 7px 12px;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.15s ease;
}
.lala-favorites__clear:hover {
  border-color: #eb5757;
  color: #eb5757;
  background: #fff5f5;
}
.lala-favorites__empty {
  background: #f8f9fb;
  border: 1px dashed #dce0ea;
  border-radius: 14px;
  padding: 56px 20px;
  text-align: center;
}
.lala-favorites__empty-icon {
  width: 68px;
  height: 68px;
  border-radius: 50%;
  background: #fff0f2;
  color: #e84a5f;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 14px;
}
.lala-favorites__empty h2 {
  margin: 0 0 8px;
  font-size: 18px;
  color: #222533;
}
.lala-favorites__empty p {
  margin: 0 auto 20px;
  max-width: 420px;
  font-size: 13.5px;
  color: #6b7182;
  line-height: 1.5;
}
.lala-favorites__cta {
  border: none;
  border-radius: 999px;
  background: #ffd24d;
  color: #222533;
  font-size: 13.5px;
  font-weight: 700;
  padding: 11px 24px;
  cursor: pointer;
}
.lala-favorites__cta:hover {
  background: #f5c332;
}
@media (max-width: 640px) {
  .lala-favorites__title {
    font-size: 20px;
  }
}
`;

const FAVORITES_GRID_FALLBACK_CSS = `
.lala-catalog__views{display:flex;align-items:center;gap:6px}
.lala-catalog__views-label{font-size:12.5px;color:#8c92a2;margin-right:4px}
.lala-view-btn{width:30px;height:30px;border-radius:6px;border:1px solid transparent;background:transparent;color:#9ba0ae;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
.lala-view-btn.is-active{color:#222533;background:#fff4cc;border-color:#ffd24d}
.lala-products-grid{display:grid;gap:14px}
.lala-products-grid--grid-5{grid-template-columns:repeat(5,minmax(0,1fr))}
.lala-products-grid--grid-3{grid-template-columns:repeat(3,minmax(0,1fr))}
.lala-products-grid--list{grid-template-columns:1fr}
@media(max-width:1200px){.lala-products-grid--grid-5{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:960px){.lala-products-grid--grid-5,.lala-products-grid--grid-3{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:640px){.lala-catalog__views-label{display:none}.lala-products-grid--grid-5,.lala-products-grid--grid-3{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}}
`;

if (typeof document !== 'undefined') {
  if (!document.getElementById('lala-catalog-shared-style')) {
    const shared = document.createElement('style');
    shared.id = 'lala-catalog-shared-style';
    shared.textContent = FAVORITES_GRID_FALLBACK_CSS;
    document.head.appendChild(shared);
  }
  if (!document.getElementById('lala-favorites-style')) {
    const style = document.createElement('style');
    style.id = 'lala-favorites-style';
    style.textContent = FAVORITES_CSS;
    document.head.appendChild(style);
  }
}

/**
 * Wishlist / Избранное page styled in the Catalog aesthetic.
 */
export function FavoritesPage({ onGoToCatalog }) {
  const { products, favorites, clearFavorites } = useStore();
  const [viewMode, setViewMode] = useState('grid-5');

  const favoriteProducts = useMemo(
    () => products.filter((p) => favorites.includes(p.id)),
    [products, favorites]
  );

  return (
    <section className="lala-favorites">
      <div className="lala-favorites__head">
        <div className="lala-favorites__title-wrap">
          <h1 className="lala-favorites__title">Избранное</h1>
          <span className="lala-favorites__count">
            {favoriteProducts.length}
          </span>
        </div>

        {favoriteProducts.length > 0 && (
          <div className="lala-favorites__actions">
            <div className="lala-catalog__views">
              <span className="lala-catalog__views-label">Вид:</span>
              <button
                type="button"
                className={`lala-view-btn ${viewMode === 'grid-5' ? 'is-active' : ''}`}
                onClick={() => setViewMode('grid-5')}
                aria-label="Сетка"
              >
                <Grid3X3 size={17} />
              </button>
              <button
                type="button"
                className={`lala-view-btn ${viewMode === 'grid-3' ? 'is-active' : ''}`}
                onClick={() => setViewMode('grid-3')}
                aria-label="Крупная сетка"
              >
                <LayoutGrid size={17} />
              </button>
              <button
                type="button"
                className={`lala-view-btn ${viewMode === 'list' ? 'is-active' : ''}`}
                onClick={() => setViewMode('list')}
                aria-label="Список"
              >
                <List size={18} />
              </button>
            </div>

            <button
              type="button"
              className="lala-favorites__clear"
              onClick={clearFavorites}
            >
              <Trash2 size={15} />
              <span>Очистить</span>
            </button>
          </div>
        )}
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="lala-favorites__empty">
          <div className="lala-favorites__empty-icon">
            <Heart size={36} strokeWidth={1.6} />
          </div>
          <h2>В избранном пока пусто</h2>
          <p>
            Нажмите на сердечко ♥ на карточке товара в каталоге, чтобы сохранить
            понравившиеся модели.
          </p>
          {onGoToCatalog && (
            <button
              type="button"
              className="lala-favorites__cta"
              onClick={onGoToCatalog}
            >
              Перейти в каталог
            </button>
          )}
        </div>
      ) : (
        <div className={`lala-products-grid lala-products-grid--${viewMode}`}>
          {favoriteProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              viewMode={viewMode === 'list' ? 'list' : 'grid'}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default FavoritesPage;
