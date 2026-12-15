import { Link } from 'react-router-dom';
import LalaLogo from './LalaLogo.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-desktop-grid">
        <div className="footer-links-cols">
          <div className="footer-link-col">
            <Link to="/">Главная</Link>
            <Link to="/news">Новости</Link>
            <Link to="/reviews">Отзывы</Link>
            <Link to="/contacts">Контакты</Link>
            <Link to="/licenses">Лицензия</Link>
          </div>
          <div className="footer-link-col">
            <Link to="/news">О компании</Link>
            <Link to="/contacts">Адрес шоурума</Link>
            <Link to="/reviews">Оставить отзыв</Link>
            <Link to="/contacts">Написать нам</Link>
          </div>
        </div>

        <div className="footer-center">
          <Link to="/">
            <LalaLogo />
          </Link>
          <div className="footer-copy">2022 © «LalaSTORE»</div>
          <div className="footer-payments" aria-label="Платежные системы">
            <span className="pay-badge pay-mir">МИР</span>
            <span className="pay-badge">PayKeeper</span>
            <span className="pay-badge">Mastercard</span>
            <span className="pay-badge pay-visa">VISA</span>
          </div>
          <Link to="/contacts" className="footer-policy">
            Политика конфиденциальности
          </Link>
        </div>

        <div className="footer-right">
          <div>
            <strong>Адрес шоурума:</strong> г. Москва,
            <br />
            Электролитный проезд 3Б стр 6
          </div>
          <a href="mailto:info@lalastore.ru">info@lalastore.ru</a>
          <a href="tel:+79163613000">
            <strong>+7 916 361-30-00</strong>
          </a>
        </div>
      </div>
    </footer>
  );
}
