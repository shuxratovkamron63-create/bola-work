import { NavLink } from 'react-router-dom';
import { Menu, Heart, ShoppingBag, User } from 'lucide-react';

export default function MobileBottomNav({ onOpenMenu }) {
  return (
    <nav className="mobile-bottom-nav" aria-label="Нижняя навигация">
      <button
        type="button"
        className="mobile-bottom-item"
        onClick={onOpenMenu}
      >
        <Menu size={18} />
        <span>Каталог</span>
      </button>

      <NavLink
        to="/news"
        className={({ isActive }) =>
          `mobile-bottom-item ${isActive ? 'active' : ''}`
        }
      >
        <Heart size={18} />
        <span>Новости</span>
      </NavLink>

      <NavLink
        to="/reviews"
        className={({ isActive }) =>
          `mobile-bottom-item ${isActive ? 'active' : ''}`
        }
      >
        <ShoppingBag size={18} />
        <span>Отзывы</span>
      </NavLink>

      <NavLink
        to="/contacts"
        className={({ isActive }) =>
          `mobile-bottom-item ${isActive ? 'active' : ''}`
        }
      >
        <User size={18} />
        <span>Контакты</span>
      </NavLink>
    </nav>
  );
}
