import React, { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  ChevronDown,
  ChevronRight,
  Folder,
  Tag,
  X,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext.jsx';

const ADMIN_CATEGORIES_CSS = `
.lala-admin {
  width: 100%;
  background: #ffffff;
  border-radius: 14px;
  border: 1px solid #e6e8f0;
  overflow: hidden;
  display: grid;
  grid-template-columns: 1fr;
}
.lala-admin--with-sidebar {
  grid-template-columns: 250px 1fr;
  min-height: 580px;
}
.lala-admin__sidebar {
  background: #282c3e;
  color: #ffffff;
  padding: 20px 14px;
}
.lala-admin__brand {
  font-size: 18px;
  font-weight: 800;
  padding: 0 10px 16px;
  color: #ffffff;
}
.lala-admin__menu {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.lala-admin__menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 13px;
  color: #d6daea;
}
.lala-admin__menu-owner {
  font-size: 11px;
  color: #8f96ad;
}
.lala-admin__menu-item.is-active {
  background: #ffd966;
  color: #1f222e;
  font-weight: 700;
}
.lala-admin__menu-item.is-active .lala-admin__menu-owner {
  color: #2b2e3d;
  font-weight: 700;
}
.lala-admin__content {
  padding: 22px 24px;
}
.lala-admin__top {
  margin-bottom: 16px;
}
.lala-admin__title {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  color: #222533;
}
.lala-admin__subtitle {
  margin: 4px 0 0;
  font-size: 12.5px;
  color: #7c8292;
}
.lala-admin__toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}
.lala-admin__search {
  position: relative;
  flex: 1;
}
.lala-admin__search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #8f95a5;
}
.lala-admin__search-input {
  width: 100%;
  box-sizing: border-box;
  border: 1px solid #dfe2eb;
  background: #f5f6f9;
  border-radius: 8px;
  padding: 9px 12px 9px 36px;
  font-size: 13.5px;
  color: #222533;
  outline: none;
}
.lala-admin__search-input:focus {
  background: #ffffff;
  border-color: #ffd24d;
}
.lala-admin__add-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: none;
  border-radius: 8px;
  background: #ffd24d;
  color: #222533;
  font-size: 13.5px;
  font-weight: 700;
  padding: 9px 16px;
  cursor: pointer;
  flex-shrink: 0;
}
.lala-admin__add-btn:hover {
  background: #f5c332;
}
.lala-admin__list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.lala-admin__empty {
  padding: 36px 20px;
  text-align: center;
  color: #7c8292;
  background: #f8f9fb;
  border-radius: 10px;
  border: 1px dashed #dce0ea;
  font-size: 13.5px;
}
.lala-admin-cat {
  border: 1px solid #eaecf2;
  border-radius: 10px;
  overflow: hidden;
  background: #ffffff;
}
.lala-admin-cat__row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 14px;
  background: #f9fafc;
}
.lala-admin-cat__expand {
  border: none;
  background: transparent;
  color: #6b7182;
  cursor: pointer;
  padding: 4px;
  display: inline-flex;
  align-items: center;
}
.lala-admin-cat__info {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.lala-admin-cat__folder {
  color: #e4ac11;
  flex-shrink: 0;
}
.lala-admin-cat__name {
  font-size: 14px;
  font-weight: 700;
  color: #222533;
}
.lala-admin-cat__badge {
  font-size: 11px;
  font-weight: 600;
  background: #eef1f7;
  color: #555b6d;
  padding: 2px 8px;
  border-radius: 999px;
}
.lala-admin-cat__prod-count {
  font-size: 11px;
  color: #8b91a1;
}
.lala-admin-cat__actions {
  display: flex;
  align-items: center;
  gap: 6px;
}
.lala-admin-btn {
  border: 1px solid #e1e4ec;
  background: #ffffff;
  color: #383c4c;
  border-radius: 6px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  transition: all 0.15s ease;
}
.lala-admin-btn--sub {
  padding: 5px 10px;
  font-size: 12px;
  font-weight: 600;
}
.lala-admin-btn--sub:hover {
  background: #fff8df;
  border-color: #ffd24d;
}
.lala-admin-btn--icon,
.lala-admin-btn--danger {
  width: 30px;
  height: 30px;
  padding: 0;
}
.lala-admin-btn--icon:hover {
  background: #f2f4f8;
  color: #1f222e;
}
.lala-admin-btn--danger:hover {
  background: #fff2f2;
  border-color: #eb5757;
  color: #eb5757;
}
.lala-admin-subs {
  border-top: 1px solid #eef0f4;
  padding: 6px 14px 10px 42px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.lala-admin-subs__empty {
  font-size: 12.5px;
  color: #9ba0ae;
  padding: 6px 0;
}
.lala-admin-sub {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 7px 10px;
  border-radius: 7px;
  background: #ffffff;
  border: 1px solid #f0f2f6;
}
.lala-admin-sub:hover {
  background: #fafbfd;
}
.lala-admin-sub__info {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  min-width: 0;
}
.lala-admin-sub__icon {
  color: #8f95a5;
}
.lala-admin-sub__path {
  font-size: 12px;
  color: #8f95a5;
}
.lala-admin-sub__name {
  font-size: 13px;
  font-weight: 600;
  color: #2b2e3b;
}
.lala-admin-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 150;
  background: rgba(24, 27, 39, 0.52);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}
.lala-admin-modal {
  width: 100%;
  max-width: 440px;
  background: #ffffff;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(18, 21, 33, 0.25);
}
.lala-admin-modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid #eef0f4;
}
.lala-admin-modal__header h2 {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  color: #222533;
}
.lala-admin-modal__close {
  border: none;
  background: transparent;
  color: #7c8292;
  cursor: pointer;
  padding: 4px;
  display: inline-flex;
}
.lala-admin-modal__form {
  padding: 18px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.lala-admin-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.lala-admin-field__label {
  font-size: 12.5px;
  font-weight: 600;
  color: #464b5c;
}
.lala-admin-field__input {
  border: 1px solid #d9dde7;
  border-radius: 8px;
  padding: 9px 12px;
  font-size: 13.5px;
  color: #222533;
  outline: none;
}
.lala-admin-field__input:focus {
  border-color: #ffd24d;
}
.lala-admin-type-switch {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.lala-admin-type-btn {
  border: 1px solid #dfe2eb;
  background: #f8f9fb;
  color: #464b5c;
  font-size: 12px;
  font-weight: 600;
  padding: 8px 10px;
  border-radius: 8px;
  cursor: pointer;
}
.lala-admin-type-btn.is-active {
  background: #fff4cc;
  border-color: #ffd24d;
  color: #1f222e;
}
.lala-admin-field__error {
  margin: 0;
  font-size: 12.5px;
  color: #eb5757;
}
.lala-admin-modal__footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 4px;
}
.lala-admin-modal__cancel {
  border: 1px solid #dfe2eb;
  background: #ffffff;
  color: #464b5c;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  padding: 9px 16px;
  cursor: pointer;
}
.lala-admin-modal__save {
  border: none;
  background: #ffd24d;
  color: #222533;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
  padding: 9px 18px;
  cursor: pointer;
}
@media (max-width: 900px) {
  .lala-admin--with-sidebar {
    grid-template-columns: 1fr;
  }
  .lala-admin__sidebar {
    display: none;
  }
}
@media (max-width: 640px) {
  .lala-admin__content {
    padding: 16px;
  }
  .lala-admin-cat__row {
    flex-wrap: wrap;
  }
  .lala-admin-cat__actions {
    width: 100%;
    justify-content: flex-end;
  }
  .lala-admin-subs {
    padding-left: 16px;
  }
  .lala-admin-sub {
    flex-wrap: wrap;
  }
}
`;

if (typeof document !== 'undefined' && !document.getElementById('lala-admin-categories-style')) {
  const style = document.createElement('style');
  style.id = 'lala-admin-categories-style';
  style.textContent = ADMIN_CATEGORIES_CSS;
  document.head.appendChild(style);
}

const ADMIN_MENU_ITEMS = [
  { label: 'Dashboard', owner: 'Muhammadsoli' },
  { label: 'Mahsulotlar', owner: 'Asadbek' },
  { label: 'Kategoriyalar', owner: 'Ibrohim', active: true },
  { label: 'Podborkalar', owner: 'Ismatilla' },
  { label: 'Banner', owner: 'Ismatilla' },
  { label: 'Buyurtmalar', owner: 'Muzaffar' },
  { label: 'Foydalanuvchilar', owner: 'Mubina' },
  { label: 'Yangiliklar', owner: 'Azizbek' },
  { label: 'Sharhlar', owner: 'Azizbek' },
  { label: 'Savollar', owner: 'Azizbek' },
  { label: 'Obunachilar', owner: 'Ismatilla' },
  { label: 'Litsenziyalar', owner: 'Muhammadsoli' },
];

/**
 * Admin Categories CRUD page (add, edit, delete main categories & subcategories).
 * Changes immediately reflect in the Catalog filters & Mobile Catalog menu.
 */
export function AdminCategoriesPage({ showSidebar = true }) {
  const {
    categories,
    products,
    addCategory,
    updateCategory,
    deleteCategory,
    addSubcategory,
    updateSubcategory,
    deleteSubcategory,
  } = useStore();

  const [search, setSearch] = useState('');
  const [expandedIds, setExpandedIds] = useState(() =>
    categories.map((c) => c.id)
  );
  const [modalState, setModalState] = useState(null);
  const [formType, setFormType] = useState('category'); // 'category' | 'subcategory'
  const [formParentId, setFormParentId] = useState('');
  const [formName, setFormName] = useState('');
  const [formError, setFormError] = useState('');

  const productCountByCat = useMemo(() => {
    const map = {};
    products.forEach((p) => {
      map[p.categoryId] = (map[p.categoryId] || 0) + 1;
      map[p.subcategoryId] = (map[p.subcategoryId] || 0) + 1;
    });
    return map;
  }, [products]);

  const filteredCategories = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return categories;

    return categories
      .map((cat) => {
        const catMatch = cat.name.toLowerCase().includes(q);
        const matchingSubs = (cat.subcategories || []).filter((sub) =>
          sub.name.toLowerCase().includes(q)
        );
        if (catMatch) return cat;
        if (matchingSubs.length > 0) {
          return { ...cat, subcategories: matchingSubs };
        }
        return null;
      })
      .filter(Boolean);
  }, [categories, search]);

  const toggleExpand = (catId) => {
    setExpandedIds((prev) =>
      prev.includes(catId) ? prev.filter((id) => id !== catId) : [...prev, catId]
    );
  };

  const openAddModal = (type = 'category', parentId = '') => {
    setFormType(type);
    setFormParentId(parentId || (categories[0]?.id || ''));
    setFormName('');
    setFormError('');
    setModalState({ mode: 'add' });
  };

  const openEditCategoryModal = (cat) => {
    setFormType('category');
    setFormParentId('');
    setFormName(cat.name);
    setFormError('');
    setModalState({ mode: 'edit', categoryId: cat.id });
  };

  const openEditSubcategoryModal = (parentId, sub) => {
    setFormType('subcategory');
    setFormParentId(parentId);
    setFormName(sub.name);
    setFormError('');
    setModalState({ mode: 'edit', categoryId: parentId, subId: sub.id });
  };

  const closeModal = () => {
    setModalState(null);
    setFormError('');
  };

  const handleSave = (e) => {
    e.preventDefault();
    const trimmed = formName.trim();
    if (!trimmed) {
      setFormError('Nomini kiriting / Введите название');
      return;
    }

    if (modalState.mode === 'add') {
      if (formType === 'category') {
        const created = addCategory(trimmed);
        if (created) {
          setExpandedIds((prev) => [...prev, created.id]);
        }
      } else {
        if (!formParentId) {
          setFormError('Asosiy bo‘limni tanlang / Выберите раздел');
          return;
        }
        addSubcategory(formParentId, trimmed);
        setExpandedIds((prev) =>
          prev.includes(formParentId) ? prev : [...prev, formParentId]
        );
      }
    } else if (modalState.mode === 'edit') {
      if (formType === 'category') {
        updateCategory(modalState.categoryId, trimmed);
      } else {
        updateSubcategory(modalState.categoryId, modalState.subId, trimmed);
      }
    }

    closeModal();
  };

  const handleDeleteCategory = (cat) => {
    const subCount = cat.subcategories?.length || 0;
    const msg =
      subCount > 0
        ? `«${cat.name}» bo‘limi va uning ${subCount} ta ichki bo‘limini o‘chirasizmi?`
        : `«${cat.name}» bo‘limini o‘chirasizmi?`;
    if (window.confirm(msg)) {
      deleteCategory(cat.id);
    }
  };

  const handleDeleteSubcategory = (parentId, sub) => {
    if (window.confirm(`«${sub.name}» ichki bo‘limini o‘chirasizmi?`)) {
      deleteSubcategory(parentId, sub.id);
    }
  };

  const totalSubcategories = categories.reduce(
    (sum, c) => sum + (c.subcategories?.length || 0),
    0
  );

  return (
    <div className={`lala-admin ${showSidebar ? 'lala-admin--with-sidebar' : ''}`}>
      {showSidebar && (
        <aside className="lala-admin__sidebar">
          <div className="lala-admin__brand">Lala admin</div>
          <ul className="lala-admin__menu">
            {ADMIN_MENU_ITEMS.map((item) => (
              <li key={item.label}>
                <div
                  className={`lala-admin__menu-item ${
                    item.active ? 'is-active' : ''
                  }`}
                >
                  <span className="lala-admin__menu-label">{item.label}</span>
                  <span className="lala-admin__menu-owner">{item.owner}</span>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      )}

      <div className="lala-admin__content">
        <div className="lala-admin__top">
          <div>
            <h1 className="lala-admin__title">Kategoriyalar</h1>
            <p className="lala-admin__subtitle">
              Bo‘limlar: {categories.length} • Ichki bo‘limlar: {totalSubcategories}{' '}
              (katalog filtrida avtomatik yangilanadi)
            </p>
          </div>
        </div>

        <div className="lala-admin__toolbar">
          <div className="lala-admin__search">
            <Search size={16} className="lala-admin__search-icon" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Qidiruv..."
              className="lala-admin__search-input"
              aria-label="Kategoriyalarni qidirish"
            />
          </div>

          <button
            type="button"
            className="lala-admin__add-btn"
            onClick={() => openAddModal('category')}
          >
            <Plus size={16} />
            <span>Qo‘shish</span>
          </button>
        </div>

        <div className="lala-admin__list">
          {filteredCategories.length === 0 ? (
            <div className="lala-admin__empty">
              Kategoriyalar topilmadi. «Qo‘shish» tugmasi orqali yangi bo‘lim
              yarating.
            </div>
          ) : (
            filteredCategories.map((cat) => {
              const isExpanded = expandedIds.includes(cat.id) || search.trim().length > 0;
              const subs = cat.subcategories || [];

              return (
                <div key={cat.id} className="lala-admin-cat">
                  <div className="lala-admin-cat__row">
                    <button
                      type="button"
                      className="lala-admin-cat__expand"
                      onClick={() => toggleExpand(cat.id)}
                      aria-label="Ichki bo‘limlarni ochish"
                    >
                      {isExpanded ? (
                        <ChevronDown size={17} />
                      ) : (
                        <ChevronRight size={17} />
                      )}
                    </button>

                    <div className="lala-admin-cat__info">
                      <Folder size={17} className="lala-admin-cat__folder" />
                      <span className="lala-admin-cat__name">{cat.name}</span>
                      <span className="lala-admin-cat__badge">
                        {subs.length} ichki bo‘lim
                      </span>
                      <span className="lala-admin-cat__prod-count">
                        {productCountByCat[cat.id] || 0} ta tovar
                      </span>
                    </div>

                    <div className="lala-admin-cat__actions">
                      <button
                        type="button"
                        className="lala-admin-btn lala-admin-btn--sub"
                        onClick={() => openAddModal('subcategory', cat.id)}
                        title="Ichki bo‘lim qo‘shish"
                      >
                        <Plus size={14} />
                        <span>Ichki bo‘lim</span>
                      </button>
                      <button
                        type="button"
                        className="lala-admin-btn lala-admin-btn--icon"
                        onClick={() => openEditCategoryModal(cat)}
                        title="O‘zgartirish"
                        aria-label={`O‘zgartirish ${cat.name}`}
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        className="lala-admin-btn lala-admin-btn--danger"
                        onClick={() => handleDeleteCategory(cat)}
                        title="O‘chirish"
                        aria-label={`O‘chirish ${cat.name}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="lala-admin-subs">
                      {subs.length === 0 ? (
                        <div className="lala-admin-subs__empty">
                          Ichki bo‘limlar yo‘q
                        </div>
                      ) : (
                        subs.map((sub) => (
                          <div key={sub.id} className="lala-admin-sub">
                            <div className="lala-admin-sub__info">
                              <Tag size={14} className="lala-admin-sub__icon" />
                              <span className="lala-admin-sub__path">
                                {cat.name} →
                              </span>
                              <span className="lala-admin-sub__name">
                                {sub.name}
                              </span>
                              <span className="lala-admin-cat__prod-count">
                                {productCountByCat[sub.id] || 0} ta tovar
                              </span>
                            </div>

                            <div className="lala-admin-cat__actions">
                              <button
                                type="button"
                                className="lala-admin-btn lala-admin-btn--icon"
                                onClick={() =>
                                  openEditSubcategoryModal(cat.id, sub)
                                }
                                title="O‘zgartirish"
                                aria-label={`O‘zgartirish ${sub.name}`}
                              >
                                <Pencil size={14} />
                              </button>
                              <button
                                type="button"
                                className="lala-admin-btn lala-admin-btn--danger"
                                onClick={() =>
                                  handleDeleteSubcategory(cat.id, sub)
                                }
                                title="O‘chirish"
                                aria-label={`O‘chirish ${sub.name}`}
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modalState && (
        <div
          className="lala-admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={closeModal}
        >
          <div
            className="lala-admin-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lala-admin-modal__header">
              <h2>
                {modalState.mode === 'add'
                  ? formType === 'category'
                    ? 'Yangi bo‘lim qo‘shish'
                    : 'Yangi ichki bo‘lim qo‘shish'
                  : formType === 'category'
                  ? 'Bo‘limni o‘zgartirish'
                  : 'Ichki bo‘limni o‘zgartirish'}
              </h2>
              <button
                type="button"
                className="lala-admin-modal__close"
                onClick={closeModal}
                aria-label="Yopish"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} className="lala-admin-modal__form">
              {modalState.mode === 'add' && (
                <div className="lala-admin-field">
                  <label className="lala-admin-field__label">Turi</label>
                  <div className="lala-admin-type-switch">
                    <button
                      type="button"
                      className={`lala-admin-type-btn ${
                        formType === 'category' ? 'is-active' : ''
                      }`}
                      onClick={() => setFormType('category')}
                    >
                      Asosiy bo‘lim
                    </button>
                    <button
                      type="button"
                      className={`lala-admin-type-btn ${
                        formType === 'subcategory' ? 'is-active' : ''
                      }`}
                      onClick={() => setFormType('subcategory')}
                    >
                      Ichki bo‘lim (Одежда → Боди)
                    </button>
                  </div>
                </div>
              )}

              {formType === 'subcategory' && modalState.mode === 'add' && (
                <div className="lala-admin-field">
                  <label
                    className="lala-admin-field__label"
                    htmlFor="lala-admin-parent"
                  >
                    Asosiy bo‘lim
                  </label>
                  <select
                    id="lala-admin-parent"
                    value={formParentId}
                    onChange={(e) => setFormParentId(e.target.value)}
                    className="lala-admin-field__input"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="lala-admin-field">
                <label
                  className="lala-admin-field__label"
                  htmlFor="lala-admin-name"
                >
                  Nomi
                </label>
                <input
                  id="lala-admin-name"
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder={
                    formType === 'category'
                      ? 'Masalan: Обувь'
                      : 'Masalan: Боди с длинным рукавом'
                  }
                  className="lala-admin-field__input"
                  autoFocus
                />
              </div>

              {formError && <p className="lala-admin-field__error">{formError}</p>}

              <div className="lala-admin-modal__footer">
                <button
                  type="button"
                  className="lala-admin-modal__cancel"
                  onClick={closeModal}
                >
                  Bekor qilish
                </button>
                <button type="submit" className="lala-admin-modal__save">
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminCategoriesPage;
