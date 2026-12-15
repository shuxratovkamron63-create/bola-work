import { Link, NavLink } from 'react-router-dom';

export default function AboutTabs({
  pageTitle = 'О компании',
  breadcrumbCurrent = 'О компании',
  hideTitleOnMobile = false,
}) {
  const tabs = [
    { to: '/', label: 'О компании', end: true },
    { to: '/news', label: 'Новости', end: false },
    { to: '/reviews', label: 'Отзывы', end: true },
    { to: '/contacts', label: 'Контакты', end: true },
    { to: '/licenses', label: 'Лицензия', end: true },
  ];

  return (
    <>
      <div className="container">
        <div
          className={`about-header ${
            hideTitleOnMobile ? 'about-header-hide-mobile' : ''
          }`}
        >
          <h1>{pageTitle}</h1>
        </div>
      </div>

      <div className="breadcrumbs-bar-wrap">
        <div className="container">
          <div className="breadcrumbs-bar">
            <Link to="/">Главная</Link>
            <span> - </span>
            <span>{breadcrumbCurrent}</span>
          </div>
        </div>
      </div>

      <div className="about-tabs-wrap">
        <div className="container">
          <nav className="about-tabs" aria-label="Разделы о компании">
            {tabs.map((tab) => (
              <NavLink
                key={tab.to}
                to={tab.to}
                end={tab.end}
                className={({ isActive }) =>
                  `about-tab ${isActive ? 'active' : ''}`
                }
              >
                {tab.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
