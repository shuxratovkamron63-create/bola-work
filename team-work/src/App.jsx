import React, { useState } from 'react';
import { Menu, Heart, ShoppingBag, ShieldCheck, Search, User } from 'lucide-react';
import { StoreProvider, useStore } from './context/StoreContext.jsx';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import AuthModal from './pages/auth/AuthModal.jsx';
import CabinetPage from './pages/cabinet/CabinetPage.jsx';
import AdminUsersPage from './components/Admin/AdminUsersPage.jsx';
import { SearchBar } from './components/SearchBar/SearchBar.jsx';
import { CatalogPage } from './components/Catalog/CatalogPage.jsx';
import { MobileCatalogMenu } from './components/Catalog/MobileCatalogMenu.jsx';
import { SearchResultsPage } from './components/SearchResults/SearchResultsPage.jsx';
import { FavoritesPage } from './components/Favorites/FavoritesPage.jsx';
import { AdminCategoriesPage } from './components/Admin/AdminCategoriesPage.jsx';
import { AskQuestionProvider } from './context/AskQuestionContext.jsx';
import LalaLogo from './components/Company/LalaLogo.jsx';
import AskQuestionModal from './components/Company/AskQuestionModal.jsx';
import ShowroomAddressBlock from './components/Company/ShowroomAddressBlock.jsx';
import AboutCompanyPage from './components/Company/AboutCompanyPage.jsx';
import NewsPage from './components/Company/NewsPage.jsx';
import NewsDetailPage from './components/Company/NewsDetailPage.jsx';
import ReviewsPage from './components/Company/ReviewsPage.jsx';
import ContactsPage from './components/Company/ContactsPage.jsx';
import LicensesPage from './components/Company/LicensesPage.jsx';
import AdminContentPage from './components/Admin/AdminContentPage.jsx';
import './styles/company.css';

const APP_CSS = `
.lala-app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.lala-header {
  border-bottom: 1px solid #eceef3;
  background: #ffffff;
  position: sticky;
  top: 0;
  z-index: 80;
}
.lala-header__top {
  background: #f7f8fa;
  border-bottom: 1px solid #eceef3;
  font-size: 12px;
  color: #6b7182;
}
.lala-container {
  width: 100%;
  max-width: 1320px;
  margin: 0 auto;
  padding: 0 20px;
}
.lala-header__top-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 34px;
}
.lala-header__top-left,
.lala-header__top-nav {
  display: flex;
  align-items: center;
  gap: 18px;
}
.lala-header__top-nav button {
  border: none;
  background: transparent;
  padding: 0;
  font-size: 12px;
  color: #5b6070;
  cursor: pointer;
}
.lala-header__top-nav button:hover,
.lala-header__top-nav button.is-active {
  color: #222533;
  font-weight: 600;
}
.lala-header__main {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 12px 0;
}
.lala-header__left {
  display: flex;
  align-items: center;
  gap: 14px;
}
.lala-header__burger {
  display: none;
  border: none;
  background: transparent;
  color: #222533;
  padding: 4px;
  cursor: pointer;
}
.lala-logo {
  border: none;
  background: transparent;
  padding: 0;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  flex-shrink: 0;
}
.lala-logo__mark {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: #282c3e;
  color: #ffd24d;
  font-size: 16px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.lala-logo__text {
  display: flex;
  flex-direction: column;
  line-height: 1;
  text-align: left;
  font-weight: 800;
  font-size: 14px;
  letter-spacing: 0.04em;
  color: #222533;
}
.lala-header__cat-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: none;
  border-radius: 999px;
  background: #ffd24d;
  color: #222533;
  font-size: 13px;
  font-weight: 700;
  padding: 9px 16px;
  cursor: pointer;
  flex-shrink: 0;
}
.lala-header__cat-btn:hover {
  background: #f5c332;
}
.lala-header__search {
  flex: 1;
  max-width: 540px;
}
.lala-header__actions {
  display: flex;
  align-items: center;
  gap: 10px;
}
.lala-header__action {
  position: relative;
  border: none;
  background: transparent;
  color: #2c3040;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 4px 8px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 11px;
  font-weight: 600;
}
.lala-header__action:hover,
.lala-header__action.is-active {
  background: #fff8df;
  color: #1f222e;
}
.lala-header__badge {
  position: absolute;
  top: 0;
  right: 6px;
  background: #ffd24d;
  color: #222533;
  font-size: 10px;
  font-weight: 800;
  min-width: 17px;
  height: 17px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
}
.lala-header__mob-search-toggle {
  display: none;
  border: none;
  background: transparent;
  color: #222533;
  padding: 6px;
  cursor: pointer;
}
.lala-header__mob-search-bar {
  display: none;
  padding: 0 0 12px;
}
.lala-main {
  flex: 1;
  padding: 24px 0 48px;
}
.lala-footer {
  border-top: 1px solid #eceef3;
  background: #f8f9fb;
  padding: 24px 0;
  font-size: 12.5px;
  color: #777d8f;
}
.lala-footer__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}
@media (max-width: 960px) {
  .lala-header__top {
    display: none;
  }
  .lala-header__cat-btn {
    display: none;
  }
  .lala-header__burger {
    display: inline-flex;
  }
}
@media (max-width: 720px) {
  .lala-container {
    padding: 0 14px;
  }
  .lala-header__search {
    display: none;
  }
  .lala-header__mob-search-toggle {
    display: inline-flex;
  }
  .lala-header__mob-search-bar {
    display: block;
  }
  .lala-header__action span:not(.lala-header__badge) {
    display: none;
  }
  .lala-main {
    padding: 16px 0 36px;
  }
}
@media (max-width: 420px) {
  /* Sarlavhada tugmalar 5 ta (Kabinet qo'shildi): sig'ishi uchun oraliq qisqartirildi */
  .lala-header__actions {
    gap: 2px;
  }
  .lala-header__main {
    gap: 8px;
  }
}
@media (max-width: 340px) {
  .lala-header__action,
  .lala-header__mob-search-toggle {
    padding: 4px;
  }
  .lala-header__left {
    gap: 6px;
  }
}
`;

if (typeof document !== 'undefined' && !document.getElementById('lala-app-style')) {
  const style = document.createElement('style');
  style.id = 'lala-app-style';
  style.textContent = APP_CSS;
  document.head.appendChild(style);
}

function AppShell() {
  const { categories, favorites, cartCount } = useStore();
  const { isLoggedIn, isAdmin } = useAuth();

  // activePage: 'catalog' | 'search' | 'favorites' | 'admin' | 'cabinet' | 'admin-users' | 'about' | 'news' | 'news-detail' | 'reviews' | 'contacts' | 'licenses' | 'admin-content'
  const [activePage, setActivePage] = useState('catalog');
  const [selectedNewsId, setSelectedNewsId] = useState(null);
  // Kirish/ro'yxatdan o'tish oynasi: null (yopiq) | 'login' | 'register'
  const [authMode, setAuthMode] = useState(null);
  const [searchInput, setSearchInput] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState('cat-clothes');
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState('sub-body');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchVisible, setMobileSearchVisible] = useState(false);

  const handleSearch = (query) => {
    setSubmittedQuery(query);
    setActivePage('search');
    setMobileSearchVisible(false);
  };

  const handleSelectCategory = (catId, subId = null) => {
    setSelectedCategoryId(catId);
    setSelectedSubcategoryId(subId);
    setActivePage('catalog');
  };

  return (
    <div className="lala-app">
      <header className="lala-header">
        <div className="lala-header__top">
          <div className="lala-container lala-header__top-inner">
            <div className="lala-header__top-left">
              <span>Москва, Электролитный проезд 3Б стр 6</span>
              <span>+7 916 361 30 00</span>
            </div>
            <nav className="lala-header__top-nav" aria-label="Навигация">
              <button
                type="button"
                className={activePage === 'catalog' ? 'is-active' : ''}
                onClick={() => setActivePage('catalog')}
              >
                Каталог
              </button>
              <button
                type="button"
                className={activePage === 'news' || activePage === 'news-detail' ? 'is-active' : ''}
                onClick={() => setActivePage('news')}
              >
                Новости
              </button>
              <button
                type="button"
                className={activePage === 'reviews' ? 'is-active' : ''}
                onClick={() => setActivePage('reviews')}
              >
                Отзывы
              </button>
              <button
                type="button"
                className={activePage === 'contacts' ? 'is-active' : ''}
                onClick={() => setActivePage('contacts')}
              >
                Контакты
              </button>
              <button
                type="button"
                className={activePage === 'licenses' ? 'is-active' : ''}
                onClick={() => setActivePage('licenses')}
              >
                Лицензия
              </button>
              <button
                type="button"
                className={activePage === 'favorites' ? 'is-active' : ''}
                onClick={() => setActivePage('favorites')}
              >
                Избранное ({favorites.length})
              </button>
              <button
                type="button"
                className={activePage === 'admin' ? 'is-active' : ''}
                onClick={() => setActivePage('admin')}
              >
                Админ: Категории
              </button>
              <button
                type="button"
                className={activePage === 'admin-content' ? 'is-active' : ''}
                onClick={() => setActivePage('admin-content')}
              >
                Админ: Новости и Отзывы
              </button>
              {isAdmin && (
                <button
                  type="button"
                  className={activePage === 'admin-users' ? 'is-active' : ''}
                  onClick={() => setActivePage('admin-users')}
                >
                  Админ: Пользователи
                </button>
              )}
            </nav>
          </div>
        </div>

        <div className="lala-container">
          <div className="lala-header__main">
            <div className="lala-header__left">
              <button
                type="button"
                className="lala-header__burger"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Открыть меню каталога"
              >
                <Menu size={22} />
              </button>

              <button
                type="button"
                className="lala-logo"
                onClick={() => {
                  setSelectedCategoryId(null);
                  setSelectedSubcategoryId(null);
                  setActivePage('catalog');
                }}
              >
                <LalaLogo size="sm" />
              </button>

              <button
                type="button"
                className="lala-header__cat-btn"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu size={16} />
                <span>Каталог</span>
              </button>
            </div>

            <div className="lala-header__search">
              <SearchBar
                value={searchInput}
                onChange={setSearchInput}
                onSearch={handleSearch}
                onSelectCategory={handleSelectCategory}
                onSelectProduct={(prod) => handleSearch(prod.name)}
              />
            </div>

            <div className="lala-header__actions">
              <button
                type="button"
                className="lala-header__mob-search-toggle"
                onClick={() => setMobileSearchVisible((v) => !v)}
                aria-label="Поиск"
              >
                <Search size={20} />
              </button>

              <button
                type="button"
                className={`lala-header__action ${
                  activePage === 'favorites' ? 'is-active' : ''
                }`}
                onClick={() => setActivePage('favorites')}
                aria-label="Избранное"
              >
                <Heart size={20} />
                {favorites.length > 0 && (
                  <span className="lala-header__badge">{favorites.length}</span>
                )}
                <span>Избранное</span>
              </button>

              <button
                type="button"
                className="lala-header__action"
                onClick={() => setActivePage('catalog')}
                aria-label="Корзина"
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="lala-header__badge">{cartCount}</span>
                )}
                <span>Корзина</span>
              </button>

              <button
                type="button"
                className={`lala-header__action ${
                  activePage === 'admin' ? 'is-active' : ''
                }`}
                onClick={() => setActivePage('admin')}
                aria-label="Админ панель"
              >
                <ShieldCheck size={20} />
                <span>Админ</span>
              </button>

              <button
                type="button"
                className={`lala-header__action ${
                  activePage === 'cabinet' ? 'is-active' : ''
                }`}
                onClick={() => (isLoggedIn ? setActivePage('cabinet') : setAuthMode('login'))}
                aria-label={isLoggedIn ? 'Личный кабинет' : 'Войти'}
              >
                <User size={20} />
                <span>{isLoggedIn ? 'Кабинет' : 'Войти'}</span>
              </button>
            </div>
          </div>

          {mobileSearchVisible && (
            <div className="lala-header__mob-search-bar">
              <SearchBar
                value={searchInput}
                onChange={setSearchInput}
                onSearch={handleSearch}
                onSelectCategory={handleSelectCategory}
                onSelectProduct={(prod) => handleSearch(prod.name)}
              />
            </div>
          )}
        </div>
      </header>

      <main className="lala-main">
        <div className="lala-container">
          {activePage === 'catalog' && (
            <>
              <CatalogPage
                selectedCategoryId={selectedCategoryId}
                selectedSubcategoryId={selectedSubcategoryId}
                onCategoryChange={(catId, subId) => {
                  setSelectedCategoryId(catId);
                  setSelectedSubcategoryId(subId);
                }}
              />
              <div style={{ marginTop: '48px' }}>
                <h2 className="lala-company-title">Адрес шоурума</h2>
                <ShowroomAddressBlock />
              </div>
            </>
          )}

          {activePage === 'about' && (
            <AboutCompanyPage onNavigate={(page) => setActivePage(page)} />
          )}

          {activePage === 'news' && (
            <NewsPage
              onNavigate={(page) => setActivePage(page)}
              onOpenNews={(id) => {
                setSelectedNewsId(id);
                setActivePage('news-detail');
              }}
            />
          )}

          {activePage === 'news-detail' && (
            <NewsDetailPage
              newsId={selectedNewsId}
              onNavigate={(page) => setActivePage(page)}
            />
          )}

          {activePage === 'reviews' && (
            <ReviewsPage onNavigate={(page) => setActivePage(page)} />
          )}

          {activePage === 'contacts' && (
            <ContactsPage onNavigate={(page) => setActivePage(page)} />
          )}

          {activePage === 'licenses' && (
            <LicensesPage onNavigate={(page) => setActivePage(page)} />
          )}

          {activePage === 'admin-content' && (
            <AdminContentPage
              onOpenNews={(id) => {
                setSelectedNewsId(id);
                setActivePage('news-detail');
              }}
            />
          )}

          {activePage === 'search' && (
            <SearchResultsPage
              searchQuery={submittedQuery}
              onClearSearch={() => {
                setSearchInput('');
                setSubmittedQuery('');
                setActivePage('catalog');
              }}
              onGoToCatalog={() => setActivePage('catalog')}
            />
          )}

          {activePage === 'favorites' && (
            <FavoritesPage onGoToCatalog={() => setActivePage('catalog')} />
          )}

          {activePage === 'admin' && <AdminCategoriesPage showSidebar={true} />}

          {activePage === 'admin-users' && <AdminUsersPage />}

          {activePage === 'cabinet' && (
            <CabinetPage
              onRequestLogin={() => setAuthMode('login')}
              onChangeUser={() => setAuthMode('login')}
            />
          )}
        </div>
      </main>

      {authMode && (
        <AuthModal
          mode={authMode}
          onModeChange={setAuthMode}
          onClose={() => setAuthMode(null)}
        />
      )}

      <footer className="lala-footer">
        <div className="lala-container lala-footer__inner">
          <button
            type="button"
            style={{ border: 'none', background: 'transparent', padding: 0, cursor: 'pointer' }}
            onClick={() => setActivePage('catalog')}
          >
            <LalaLogo size="sm" />
          </button>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <button type="button" onClick={() => setActivePage('news')} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#5b6070' }}>Новости</button>
            <button type="button" onClick={() => setActivePage('reviews')} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#5b6070' }}>Отзывы</button>
            <button type="button" onClick={() => setActivePage('contacts')} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#5b6070' }}>Контакты</button>
            <button type="button" onClick={() => setActivePage('licenses')} style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: '#5b6070' }}>Лицензия</button>
          </div>
          <span>2022 © «LalaSTORE»</span>
        </div>
      </footer>

      <AskQuestionModal />

      <MobileCatalogMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        categories={categories}
        selectedCategoryId={selectedCategoryId}
        selectedSubcategoryId={selectedSubcategoryId}
        onSelectCategory={handleSelectCategory}
        onOpenSearch={() => setMobileSearchVisible(true)}
        onNavigate={(page) => setActivePage(page)}
        favoritesCount={favorites.length}
        cartCount={cartCount}
      />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AuthProvider>
        <AskQuestionProvider>
          <AppShell />
        </AskQuestionProvider>
      </AuthProvider>
    </StoreProvider>
  );
}
