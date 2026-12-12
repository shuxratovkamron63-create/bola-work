import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Search, X, ArrowRight, FolderOpen } from 'lucide-react';
import { useOptionalStore } from '../../context/StoreContext.jsx';

const SEARCH_BAR_CSS = `
.lala-search {
  position: relative;
  width: 100%;
  max-width: 540px;
}
.lala-search__form {
  display: flex;
  align-items: center;
  background: #f5f6f8;
  border: 1.5px solid #e5e7ee;
  border-radius: 999px;
  padding: 3px 3px 3px 14px;
  transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
}
.lala-search__form:focus-within {
  background: #ffffff;
  border-color: #ffd24d;
  box-shadow: 0 0 0 3px rgba(255, 210, 77, 0.2);
}
.lala-search__icon {
  color: #8f95a5;
  flex-shrink: 0;
  margin-right: 8px;
}
.lala-search__input {
  flex: 1;
  min-width: 0;
  border: none;
  background: transparent;
  outline: none;
  font-size: 13.5px;
  color: #242736;
  padding: 7px 4px;
}
.lala-search__input::placeholder {
  color: #9ba0ae;
}
.lala-search__clear {
  background: none;
  border: none;
  color: #8f95a5;
  cursor: pointer;
  padding: 4px 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.lala-search__clear:hover {
  color: #2b2e3b;
}
.lala-search__submit {
  border: none;
  border-radius: 999px;
  background: #ffd24d;
  color: #222533;
  font-size: 13px;
  font-weight: 700;
  padding: 8px 22px;
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.18s ease;
}
.lala-search__submit:hover {
  background: #f5c332;
}
.lala-search__dropdown {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  background: #ffffff;
  border: 1px solid #e6e8ef;
  border-radius: 12px;
  box-shadow: 0 16px 36px rgba(29, 33, 48, 0.14);
  z-index: 60;
  overflow: hidden;
  max-height: 440px;
  overflow-y: auto;
}
.lala-search__empty {
  padding: 18px 16px;
  font-size: 13px;
  color: #777d8f;
  text-align: center;
}
.lala-search__group {
  padding: 8px 0;
  border-bottom: 1px solid #f1f2f6;
}
.lala-search__group-title {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #8e94a4;
  padding: 4px 14px 6px;
}
.lala-search__cat-item {
  width: 100%;
  border: none;
  background: transparent;
  padding: 8px 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  text-align: left;
  font-size: 13px;
  color: #242736;
}
.lala-search__cat-item:hover {
  background: #fff9e6;
}
.lala-search__cat-icon {
  color: #e2ad17;
  flex-shrink: 0;
}
.lala-search__cat-name {
  font-weight: 600;
}
.lala-search__cat-path {
  margin-left: auto;
  font-size: 11.5px;
  color: #8d93a3;
}
.lala-search__prod-item {
  width: 100%;
  border: none;
  background: transparent;
  padding: 8px 14px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  text-align: left;
}
.lala-search__prod-item:hover {
  background: #f8f9fb;
}
.lala-search__prod-thumb {
  width: 40px;
  height: 40px;
  border-radius: 6px;
  object-fit: cover;
  background: #d2d5d9;
  flex-shrink: 0;
}
.lala-search__prod-info {
  flex: 1;
  min-width: 0;
}
.lala-search__prod-name {
  font-size: 13px;
  font-weight: 500;
  color: #242736;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.lala-search__prod-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  font-weight: 700;
  color: #1f222e;
  margin-top: 2px;
}
.lala-search__prod-status {
  font-weight: 500;
  font-size: 11px;
  color: #777d8f;
}
.lala-search__highlight {
  background: #ffe899;
  color: #1f222e;
  border-radius: 2px;
  padding: 0 1px;
}
.lala-search__all-btn {
  width: 100%;
  border: none;
  background: #fff9e6;
  color: #222533;
  font-size: 13px;
  font-weight: 600;
  padding: 12px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
}
.lala-search__all-btn:hover {
  background: #ffefc0;
}
@media (max-width: 640px) {
  .lala-search__submit {
    padding: 7px 14px;
    font-size: 12px;
  }
  .lala-search__input {
    font-size: 13px;
  }
}
`;

if (typeof document !== 'undefined' && !document.getElementById('lala-search-bar-style')) {
  const style = document.createElement('style');
  style.id = 'lala-search-bar-style';
  style.textContent = SEARCH_BAR_CSS;
  document.head.appendChild(style);
}

function HighlightMatch({ text, query }) {
  if (!query.trim()) return text;
  const escaped = query.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = text.split(regex);

  return parts.map((part, idx) =>
    part.toLowerCase() === query.trim().toLowerCase() ? (
      <mark key={idx} className="lala-search__highlight">
        {part}
      </mark>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

/**
 * Reusable SearchBar component with live suggestions ("Поиск когда начали писать").
 * Designed for Kamronbek to drop straight into the site Header.
 */
const EMPTY_ARRAY = [];

export function SearchBar({
  value,
  onChange,
  onSearch,
  onSelectCategory,
  onSelectProduct,
  products: propProducts,
  categories: propCategories,
  placeholder = 'Поиск по каталогу (например: боди)...',
  className = '',
}) {
  const store = useOptionalStore();
  const products = propProducts || store?.products || EMPTY_ARRAY;
  const categories = propCategories || store?.categories || EMPTY_ARRAY;

  const [internalQuery, setInternalQuery] = useState(value || '');
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  const query = typeof value === 'string' ? value : internalQuery;

  const setQuery = (next) => {
    if (onChange) {
      onChange(next);
    }
    if (typeof value !== 'string') {
      setInternalQuery(next);
    }
  };

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { categories: [], products: [] };

    const matchedCategories = [];
    categories.forEach((cat) => {
      if (cat.name.toLowerCase().includes(q)) {
        matchedCategories.push({
          type: 'category',
          categoryId: cat.id,
          subcategoryId: null,
          label: cat.name,
          breadcrumb: 'Категория',
        });
      }
      (cat.subcategories || []).forEach((sub) => {
        if (sub.name.toLowerCase().includes(q)) {
          matchedCategories.push({
            type: 'subcategory',
            categoryId: cat.id,
            subcategoryId: sub.id,
            label: sub.name,
            breadcrumb: `${cat.name} → ${sub.name}`,
          });
        }
      });
    });

    // Build subcategory name lookup so searching "боди" matches products in Боди too
    const subNameMap = {};
    categories.forEach((cat) => {
      (cat.subcategories || []).forEach((sub) => {
        subNameMap[sub.id] = sub.name.toLowerCase();
      });
    });

    const matchedProducts = products
      .filter((p) => {
        const nameHit = p.name.toLowerCase().includes(q);
        const subHit = (subNameMap[p.subcategoryId] || '').includes(q);
        return nameHit || subHit;
      })
      .slice(0, 6);

    return {
      categories: matchedCategories.slice(0, 4),
      products: matchedProducts,
    };
  }, [query, products, categories]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsOpen(false);
    if (onSearch) {
      onSearch(query.trim());
    }
  };

  const handleClear = () => {
    setQuery('');
    setIsOpen(false);
  };

  const handlePickCategory = (item) => {
    setIsOpen(false);
    if (onSelectCategory) {
      onSelectCategory(item.categoryId, item.subcategoryId);
    } else if (onSearch) {
      onSearch(item.label);
    }
  };

  const handlePickProduct = (product) => {
    setQuery(product.name);
    setIsOpen(false);
    if (onSelectProduct) {
      onSelectProduct(product);
    } else if (onSearch) {
      onSearch(product.name);
    }
  };

  const hasDropdownContent =
    query.trim().length > 0 &&
    (suggestions.categories.length > 0 || suggestions.products.length > 0);

  return (
    <div className={`lala-search ${className}`} ref={wrapperRef}>
      <form className="lala-search__form" onSubmit={handleSubmit} role="search">
        <Search size={16} className="lala-search__icon" />
        <input
          type="text"
          className="lala-search__input"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => {
            if (query.trim()) setIsOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setIsOpen(false);
          }}
          placeholder={placeholder}
          aria-label="Поиск товаров"
        />
        {query && (
          <button
            type="button"
            className="lala-search__clear"
            onClick={handleClear}
            aria-label="Очистить поиск"
          >
            <X size={15} />
          </button>
        )}
        <button type="submit" className="lala-search__submit">
          Найти
        </button>
      </form>

      {isOpen && query.trim().length > 0 && (
        <div className="lala-search__dropdown">
          {!hasDropdownContent ? (
            <div className="lala-search__empty">
              По запросу «{query.trim()}» ничего не найдено
            </div>
          ) : (
            <>
              {suggestions.categories.length > 0 && (
                <div className="lala-search__group">
                  <div className="lala-search__group-title">Разделы</div>
                  {suggestions.categories.map((cat) => (
                    <button
                      key={`${cat.categoryId}-${cat.subcategoryId || 'root'}`}
                      type="button"
                      className="lala-search__cat-item"
                      onClick={() => handlePickCategory(cat)}
                    >
                      <FolderOpen size={15} className="lala-search__cat-icon" />
                      <span className="lala-search__cat-name">
                        <HighlightMatch text={cat.label} query={query} />
                      </span>
                      <span className="lala-search__cat-path">{cat.breadcrumb}</span>
                    </button>
                  ))}
                </div>
              )}

              {suggestions.products.length > 0 && (
                <div className="lala-search__group">
                  <div className="lala-search__group-title">Товары</div>
                  {suggestions.products.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      className="lala-search__prod-item"
                      onClick={() => handlePickProduct(product)}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="lala-search__prod-thumb"
                      />
                      <div className="lala-search__prod-info">
                        <div className="lala-search__prod-name">
                          <HighlightMatch text={product.name} query={query} />
                        </div>
                        <div className="lala-search__prod-meta">
                          <span>{product.price} {product.unit || '₽/шт'}</span>
                          <span className="lala-search__prod-status">{product.status}</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                className="lala-search__all-btn"
                onClick={handleSubmit}
              >
                <span>Показать все результаты по запросу «{query.trim()}»</span>
                <ArrowRight size={15} />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBar;
