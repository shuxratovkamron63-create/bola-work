import React, { useState } from 'react';
import { X, Search, ChevronUp, ChevronDown, Menu, Heart, ShoppingBag, User } from 'lucide-react';

const MOBILE_CATALOG_MENU_CSS = `
.lala-mob-cat {
  position: fixed;
  inset: 0;
  z-index: 120;
  background: #282c3e;
  color: #ffffff;
  display: flex;
  flex-direction: column;
}
.lala-mob-cat__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.lala-mob-cat__icon-btn {
  border: none;
  background: transparent;
  color: #d7dbe7;
  padding: 6px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.lala-mob-cat__title {
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
}
.lala-mob-cat__body {
  flex: 1;
  overflow-y: auto;
  padding: 12px 16px 24px;
}
.lala-mob-cat__all-btn {
  width: 100%;
  text-align: left;
  border: none;
  background: rgba(255, 255, 255, 0.06);
  color: #e9ecf4;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 10px;
  cursor: pointer;
}
.lala-mob-cat__all-btn.is-active {
  color: #ffd24d;
}
.lala-mob-cat__group {
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  padding: 6px 0;
}
.lala-mob-cat__parent-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.lala-mob-cat__parent-btn {
  flex: 1;
  text-align: left;
  border: none;
  background: transparent;
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  padding: 10px 4px;
  cursor: pointer;
}
.lala-mob-cat__parent-btn.is-active {
  color: #ffd24d;
}
.lala-mob-cat__chevron-btn {
  border: none;
  background: transparent;
  color: #b7bdd0;
  padding: 8px;
  cursor: pointer;
}
.lala-mob-cat__sublist {
  list-style: none;
  margin: 0;
  padding: 0 0 8px 14px;
}
.lala-mob-cat__sub-btn {
  width: 100%;
  text-align: left;
  border: none;
  background: transparent;
  color: #b8bed0;
  font-size: 13px;
  padding: 7px 4px;
  cursor: pointer;
}
.lala-mob-cat__sub-btn.is-active {
  color: #ffd24d;
  font-weight: 600;
}
.lala-mob-cat__bottom {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  background: #232738;
  padding: 8px 4px;
}
.lala-mob-cat__tab {
  border: none;
  background: transparent;
  color: #9ba2b8;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  cursor: pointer;
  padding: 4px 0;
}
.lala-mob-cat__tab.is-active {
  color: #ffd24d;
}
.lala-mob-cat__tab-icon {
  position: relative;
  display: inline-flex;
}
.lala-mob-cat__badge {
  position: absolute;
  top: -5px;
  right: -8px;
  background: #ffd24d;
  color: #222533;
  font-size: 9px;
  font-weight: 800;
  min-width: 15px;
  height: 15px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 3px;
}
`;

if (typeof document !== 'undefined' && !document.getElementById('lala-mobile-catalog-menu-style')) {
  const style = document.createElement('style');
  style.id = 'lala-mobile-catalog-menu-style';
  style.textContent = MOBILE_CATALOG_MENU_CSS;
  document.head.appendChild(style);
}

/**
 * Full-screen dark mobile catalog drawer matching Figma "Каталог — telefon".
 */
export function MobileCatalogMenu({
  isOpen,
  onClose,
  categories = [],
  selectedCategoryId,
  selectedSubcategoryId,
  onSelectCategory,
  onOpenSearch,
  onNavigate,
  favoritesCount = 0,
  cartCount = 0,
}) {
  const [expandedId, setExpandedId] = useState(
    selectedCategoryId || (categories[0] && categories[0].id) || null
  );

  if (!isOpen) return null;

  const handleToggleParent = (catId) => {
    setExpandedId((prev) => (prev === catId ? null : catId));
  };

  const handlePick = (categoryId, subcategoryId = null) => {
    onSelectCategory(categoryId, subcategoryId);
    onClose();
  };

  return (
    <div className="lala-mob-cat" role="dialog" aria-modal="true" aria-label="Каталог">
      <div className="lala-mob-cat__header">
        <button
          type="button"
          className="lala-mob-cat__icon-btn"
          onClick={onClose}
          aria-label="Закрыть каталог"
        >
          <X size={20} />
        </button>
        <span className="lala-mob-cat__title">Каталог</span>
        <button
          type="button"
          className="lala-mob-cat__icon-btn"
          onClick={() => {
            onClose();
            if (onOpenSearch) onOpenSearch();
          }}
          aria-label="Открыть поиск"
        >
          <Search size={19} />
        </button>
      </div>

      <div className="lala-mob-cat__body">
        <button
          type="button"
          className={`lala-mob-cat__all-btn ${
            !selectedCategoryId && !selectedSubcategoryId ? 'is-active' : ''
          }`}
          onClick={() => handlePick(null, null)}
        >
          Весь каталог
        </button>

        {categories.map((cat) => {
          const isExpanded = expandedId === cat.id;
          const hasSubs = cat.subcategories && cat.subcategories.length > 0;
          const isParentActive =
            selectedCategoryId === cat.id && !selectedSubcategoryId;

          return (
            <div key={cat.id} className="lala-mob-cat__group">
              <div className="lala-mob-cat__parent-row">
                <button
                  type="button"
                  className={`lala-mob-cat__parent-btn ${
                    isParentActive ? 'is-active' : ''
                  }`}
                  onClick={() => handlePick(cat.id, null)}
                >
                  {cat.name}
                </button>
                {hasSubs && (
                  <button
                    type="button"
                    className="lala-mob-cat__chevron-btn"
                    onClick={() => handleToggleParent(cat.id)}
                    aria-label={`Развернуть ${cat.name}`}
                  >
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                )}
              </div>

              {hasSubs && isExpanded && (
                <ul className="lala-mob-cat__sublist">
                  {cat.subcategories.map((sub) => {
                    const isSubActive = selectedSubcategoryId === sub.id;
                    return (
                      <li key={sub.id}>
                        <button
                          type="button"
                          className={`lala-mob-cat__sub-btn ${
                            isSubActive ? 'is-active' : ''
                          }`}
                          onClick={() => handlePick(cat.id, sub.id)}
                        >
                          {sub.name}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}

        <div className="lala-mob-cat__group" style={{ marginTop: '12px' }}>
          {[
            { key: 'about', label: 'О компании' },
            { key: 'news', label: 'Новости' },
            { key: 'reviews', label: 'Отзывы' },
            { key: 'contacts', label: 'Контакты' },
            { key: 'licenses', label: 'Лицензия' },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              className="lala-mob-cat__sub-btn"
              style={{ color: '#e9ecf4', fontSize: '14px', padding: '9px 4px' }}
              onClick={() => {
                onClose();
                if (onNavigate) onNavigate(item.key);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <nav className="lala-mob-cat__bottom">
        <button
          type="button"
          className="lala-mob-cat__tab is-active"
          onClick={onClose}
        >
          <Menu size={18} />
          <span>Каталог</span>
        </button>
        <button
          type="button"
          className="lala-mob-cat__tab"
          onClick={() => {
            onClose();
            if (onNavigate) onNavigate('favorites');
          }}
        >
          <span className="lala-mob-cat__tab-icon">
            <Heart size={18} />
            {favoritesCount > 0 && (
              <span className="lala-mob-cat__badge">{favoritesCount}</span>
            )}
          </span>
          <span>Избранное</span>
        </button>
        <button
          type="button"
          className="lala-mob-cat__tab"
          onClick={onClose}
        >
          <span className="lala-mob-cat__tab-icon">
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="lala-mob-cat__badge">{cartCount}</span>
            )}
          </span>
          <span>Корзина</span>
        </button>
        <button
          type="button"
          className="lala-mob-cat__tab"
          onClick={() => {
            onClose();
            if (onNavigate) onNavigate('admin');
          }}
        >
          <User size={18} />
          <span>Админ</span>
        </button>
      </nav>
    </div>
  );
}

export default MobileCatalogMenu;
