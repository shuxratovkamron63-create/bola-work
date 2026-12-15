export default function AboutTabs({
  activeTab,
  onNavigate,
  pageTitle = 'О компании',
  breadcrumbCurrent = 'О компании',
  hideTitleOnMobile = false,
}) {
  const tabs = [
    { key: 'about', label: 'О компании' },
    { key: 'news', label: 'Новости' },
    { key: 'reviews', label: 'Отзывы' },
    { key: 'contacts', label: 'Контакты' },
    { key: 'licenses', label: 'Лицензия' },
  ];

  return (
    <>
      <div
        className={`lala-about-header ${
          hideTitleOnMobile ? 'lala-about-header-hide-mobile' : ''
        }`}
      >
        <h1>{pageTitle}</h1>
      </div>

      <div className="lala-breadcrumbs-wrap">
        <div className="lala-breadcrumbs-bar">
          <button
            type="button"
            className="lala-breadcrumb-link"
            onClick={() => onNavigate('catalog')}
          >
            Главная
          </button>
          <span> - </span>
          <span>{breadcrumbCurrent}</span>
        </div>
      </div>

      <div className="lala-about-tabs-wrap">
        <nav className="lala-about-tabs" aria-label="Разделы о компании">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`lala-about-tab ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => onNavigate(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </>
  );
}
