import React, { useState } from 'react';
import { Heart, Check } from 'lucide-react';
import { useOptionalStore } from '../../context/StoreContext.jsx';

const PRODUCT_CARD_CSS = `
.lala-product-card {
  background: #ffffff;
  border: 1px solid #eceef2;
  border-radius: 10px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  transition: box-shadow 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
  position: relative;
}
.lala-product-card:hover {
  box-shadow: 0 8px 20px rgba(34, 38, 54, 0.08);
  border-color: #e2e5ec;
}
.lala-product-card__media {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1.04;
  border-radius: 8px;
  overflow: hidden;
  background: #d2d5d9;
  margin-bottom: 10px;
}
.lala-product-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.25s ease;
}
.lala-product-card:hover .lala-product-card__img {
  transform: scale(1.03);
}
.lala-product-card__status {
  position: absolute;
  top: 8px;
  left: 8px;
  z-index: 2;
  font-size: 10.5px;
  font-weight: 600;
  line-height: 1;
  padding: 5px 10px;
  border-radius: 999px;
  color: #ffffff;
  letter-spacing: 0.01em;
}
.lala-status--in-stock {
  background-color: #b7e655;
  color: #242836;
}
.lala-status--out-of-stock {
  background-color: #f06060;
  color: #ffffff;
}
.lala-status--warehouse {
  background-color: #54a0f5;
  color: #ffffff;
}
.lala-product-card__heart {
  position: absolute;
  top: 6px;
  right: 6px;
  z-index: 2;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(4px);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.15s ease, background-color 0.15s ease;
  padding: 0;
}
.lala-product-card__heart:hover {
  transform: scale(1.08);
  background: #ffffff;
}
.lala-product-card__heart.is-active {
  background: #fff0f2;
}
.lala-product-card__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  justify-content: space-between;
  text-align: center;
}
.lala-product-card__title {
  margin: 0 0 8px;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1.35;
  color: #2b2e3b;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 34px;
}
.lala-product-card__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  font-size: 12px;
  color: #707586;
  margin-bottom: 10px;
}
.lala-product-card__footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.lala-product-card__price {
  font-size: 14px;
  font-weight: 700;
  color: #1f222e;
}
.lala-product-card__btn {
  width: 100%;
  border: none;
  border-radius: 999px;
  background: #ffd24d;
  color: #222533;
  font-size: 12px;
  font-weight: 700;
  padding: 9px 14px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  transition: background-color 0.18s ease, transform 0.12s ease;
}
.lala-product-card__btn:hover:not(:disabled) {
  background: #f5c332;
}
.lala-product-card__btn:active:not(:disabled) {
  transform: scale(0.98);
}
.lala-product-card__btn.is-added {
  background: #62bc46;
  color: #ffffff;
}
.lala-product-card__btn:disabled {
  background: #e5e7ec;
  color: #8f95a5;
  cursor: not-allowed;
}
.lala-product-card--list {
  flex-direction: row;
  align-items: center;
  gap: 16px;
  padding: 12px 16px;
}
.lala-product-card--list .lala-product-card__media {
  width: 112px;
  min-width: 112px;
  margin-bottom: 0;
}
.lala-product-card--list .lala-product-card__body {
  text-align: left;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.lala-product-card--list .lala-product-card__title {
  font-size: 14px;
  font-weight: 600;
  min-height: auto;
  margin-bottom: 4px;
}
.lala-product-card--list .lala-product-card__footer {
  flex-direction: row;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
}
.lala-product-card--list .lala-product-card__price {
  font-size: 16px;
  white-space: nowrap;
}
.lala-product-card--list .lala-product-card__btn {
  width: auto;
  min-width: 130px;
}
@media (max-width: 640px) {
  .lala-product-card {
    padding: 8px;
  }
  .lala-product-card__title {
    font-size: 12px;
    min-height: 32px;
  }
  .lala-product-card__price {
    font-size: 13px;
  }
  .lala-product-card__btn {
    padding: 8px 10px;
    font-size: 11.5px;
  }
  .lala-product-card--list {
    flex-direction: row;
    gap: 12px;
    padding: 10px;
  }
  .lala-product-card--list .lala-product-card__media {
    width: 88px;
    min-width: 88px;
  }
  .lala-product-card--list .lala-product-card__body {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  .lala-product-card--list .lala-product-card__footer {
    width: 100%;
    justify-content: space-between;
  }
  .lala-product-card--list .lala-product-card__btn {
    min-width: 105px;
  }
}
`;

if (typeof document !== 'undefined' && !document.getElementById('lala-product-card-style')) {
  const style = document.createElement('style');
  style.id = 'lala-product-card-style';
  style.textContent = PRODUCT_CARD_CSS;
  document.head.appendChild(style);
}

const STATUS_CLASS_MAP = {
  'В наличии': 'lala-status--in-stock',
  'Нет в наличии': 'lala-status--out-of-stock',
  'На складе': 'lala-status--warehouse',
};

/**
 * Reusable ProductCard component (used in Catalog, SearchResults, Favorites, and by other modules).
 * Works both with StoreContext and standalone via explicit props.
 */
export function ProductCard({
  product,
  viewMode = 'grid',
  isFavorite: propIsFavorite,
  onToggleFavorite,
  onAddToCart,
  onSelect,
}) {
  const store = useOptionalStore();
  const [justAdded, setJustAdded] = useState(false);

  if (!product) return null;

  const isFav =
    typeof propIsFavorite === 'boolean'
      ? propIsFavorite
      : store
      ? store.isFavorite(product.id)
      : false;

  const isOutOfStock = product.status === 'Нет в наличии';
  const statusClass = STATUS_CLASS_MAP[product.status] || 'lala-status--in-stock';

  const handleHeartClick = (e) => {
    e.stopPropagation();
    if (onToggleFavorite) {
      onToggleFavorite(product.id);
    } else if (store) {
      store.toggleFavorite(product.id);
    }
  };

  const handleCartClick = (e) => {
    e.stopPropagation();
    if (isOutOfStock) return;

    if (onAddToCart) {
      onAddToCart(product);
    } else if (store) {
      store.addToCart(product);
    }

    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const handleCardClick = () => {
    if (store?.recordView) {
      store.recordView(product.id);
    }
    if (onSelect) {
      onSelect(product);
    }
  };

  return (
    <article
      className={`lala-product-card lala-product-card--${viewMode}`}
      onClick={handleCardClick}
    >
      <div className="lala-product-card__media">
        <span className={`lala-product-card__status ${statusClass}`}>
          {product.status}
        </span>

        <button
          type="button"
          className={`lala-product-card__heart ${isFav ? 'is-active' : ''}`}
          onClick={handleHeartClick}
          aria-label={isFav ? 'Убрать из избранного' : 'Добавить в избранное'}
          title={isFav ? 'Убрать из избранного' : 'Добавить в избранное'}
        >
          <Heart
            size={18}
            fill={isFav ? '#E84A5F' : 'none'}
            stroke={isFav ? '#E84A5F' : '#8A90A0'}
            strokeWidth={2}
          />
        </button>

        <img
          src={product.image}
          alt={product.name}
          className="lala-product-card__img"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.opacity = '0.25';
          }}
        />
      </div>

      <div className="lala-product-card__body">
        <h3 className="lala-product-card__title" title={product.name}>
          {product.name}
        </h3>

        {viewMode === 'list' && (
          <div className="lala-product-card__meta">
            <span>Цвет: {product.color}</span>
            {product.sizes && product.sizes.length > 0 && (
              <span>Размеры: {product.sizes.join(', ')}</span>
            )}
          </div>
        )}

        <div className="lala-product-card__footer">
          <div className="lala-product-card__price">
            {product.price} {product.unit || '₽/шт'}
          </div>

          <button
            type="button"
            className={`lala-product-card__btn ${justAdded ? 'is-added' : ''}`}
            onClick={handleCartClick}
            disabled={isOutOfStock}
          >
            {isOutOfStock ? (
              'Нет в наличии'
            ) : justAdded ? (
              <>
                <Check size={14} strokeWidth={2.5} />
                <span>В корзине</span>
              </>
            ) : (
              'В корзину'
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
