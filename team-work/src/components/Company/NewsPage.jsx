import { useEffect, useState } from 'react';
import { newsApi } from '../../api/contentStorage.jsx';
import AboutTabs from './AboutTabs.jsx';

export default function NewsPage({ onNavigate, onOpenNews }) {
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    newsApi
      .getAll()
      .then((rows) => {
        if (active) setNewsList(rows);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <AboutTabs
        activeTab="news"
        onNavigate={onNavigate}
        pageTitle="О компании"
        breadcrumbCurrent="О компании"
        hideTitleOnMobile
      />

      <section className="lala-company-section">
        <h2 className="lala-company-title">Новости</h2>

        {loading && <p>Загрузка новостей...</p>}

        {!loading && newsList.length === 0 && (
          <p className="lala-muted">Новостей пока нет.</p>
        )}

        {!loading && newsList.length > 0 && (
          <div className="lala-news-grid">
            {newsList.map((item) => (
              <button
                key={item.id}
                type="button"
                className="lala-news-card"
                onClick={() => onOpenNews(item.id)}
              >
                <div className="lala-news-card-img-wrap">
                  {item.image ? (
                    <img src={item.image} alt={item.title} />
                  ) : (
                    <div className="lala-news-card-placeholder" aria-hidden="true" />
                  )}
                </div>
                <div className="lala-news-card-date">{item.date}</div>
                <h3 className="lala-news-card-title">{item.title}</h3>
              </button>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
