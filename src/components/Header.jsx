import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Heart,
  ShoppingBag,
  User,
  Menu,
  Search,
  X,
} from 'lucide-react';
import LalaLogo from './LalaLogo.jsx';

export default function Header({ onMenuOpenChange, isMenuOpen }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/news${searchQuery.trim() ? `?q=${encodeURIComponent(searchQuery.trim())}` : ''}`);
    setMobileSearchOpen(false);
  };

  const closeDrawer = () => {
    if (onMenuOpenChange) onMenuOpenChange(false);
  };

  return (
    <>
      <header className="site-header">
        <div className="header-topbar">
          <div className="container header-topbar-inner">
            <div className="header-topbar-left">
              <Link to="/contacts" className="header-info-item">
                <MapPin size={14} />
                <span>Москва, Электролитный проезд 3Б стр 6</span>
              </Link>
              <a href="tel:+79163613000" className="header-info-item">
                <Phone size={14} />
                <span>+7 916 361-30-00</span>
              </a>
            </div>
            <nav className="header-topbar-nav" aria-label="Верхнее меню">
              <NavLink to="/">Главная</NavLink>
              <NavLink to="/news">Новости</NavLink>
              <NavLink to="/reviews">Отзывы</NavLink>
              <NavLink to="/contacts">Контакты</NavLink>
              <NavLink to="/licenses">Лицензия</NavLink>
            </nav>
          </div>
        </div>

        <div className="header-main">
          <div className="container header-main-inner">
            <Link to="/" aria-label="LalaSTORE — Главная">
              <LalaLogo />
            </Link>

            <form className="header-search" onSubmit={handleSearch}>
              <Search size={16} className="header-search-icon" />
              <input
                type="text"
                placeholder="Начните писать"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="header-search-btn">
                НАЙТИ
              </button>
            </form>

            <div className="header-actions">
              <Link to="/news" className="header-action-item">
                <Heart size={20} strokeWidth={1.7} color="#F7D547" fill="#F7D547" />
                <span>Избранное</span>
              </Link>
              <Link to="/reviews" className="header-action-item">
                <ShoppingBag size={20} strokeWidth={1.7} />
                <span>Корзина</span>
              </Link>
              <Link to="/admin" className="header-action-item">
                <User size={20} strokeWidth={1.7} />
                <span>Войти</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mobile-header">
          <button
            type="button"
            className="mobile-header-btn"
            aria-label="Открыть меню"
            onClick={() => onMenuOpenChange && onMenuOpenChange(true)}
          >
            <Menu size={22} />
          </button>

          <Link to="/" aria-label="LalaSTORE">
            <LalaLogo size="sm" />
          </Link>

          <button
            type="button"
            className="mobile-header-btn"
            aria-label="Поиск"
            onClick={() => setMobileSearchOpen((prev) => !prev)}
          >
            <Search size={20} />
          </button>
        </div>

        {mobileSearchOpen && (
          <div className="mobile-search-bar">
            <form className="header-search" onSubmit={handleSearch}>
              <Search size={16} className="header-search-icon" />
              <input
                type="text"
                placeholder="Начните писать"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="header-search-btn">
                НАЙТИ
              </button>
            </form>
          </div>
        )}
      </header>

      {isMenuOpen && (
        <>
          <div className="mobile-drawer-overlay" onClick={closeDrawer} />
          <aside className="mobile-drawer" aria-label="Мобильное меню">
            <div className="mobile-drawer-header">
              <LalaLogo size="sm" />
              <button
                type="button"
                className="mobile-header-btn"
                aria-label="Закрыть меню"
                onClick={closeDrawer}
              >
                <X size={20} />
              </button>
            </div>

            <nav className="mobile-drawer-nav">
              <NavLink to="/" onClick={closeDrawer}>
                Главная (Шоурум и Товары)
              </NavLink>
              <NavLink to="/news" onClick={closeDrawer}>
                Новости
              </NavLink>
              <NavLink to="/reviews" onClick={closeDrawer}>
                Отзывы
              </NavLink>
              <NavLink to="/contacts" onClick={closeDrawer}>
                Контакты
              </NavLink>
              <NavLink to="/licenses" onClick={closeDrawer}>
                Лицензия
              </NavLink>
            </nav>

            <div className="mobile-drawer-info">
              <span>г. Москва, Электролитный проезд 3Б стр 6</span>
              <span>Метро: Нагорная</span>
              <span>+7 916 361-30-00</span>
              <span>info@lalastore.ru</span>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
