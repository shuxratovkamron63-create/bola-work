import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { newsApi } from '../api/client.jsx';
import AboutTabs from '../components/AboutTabs.jsx';

export default function NewsPage() {
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams] = useSearchParams();
  const query = (searchParams.get('q') || '').trim().toLowerCase();

  useEffect(() => {
    let active = true;
    setLoading(true);
    newsApi
      .getAll()
      .then((data) => {
        if (active) {
          setNewsList(data);
          setError('');
        }
      })
      .catch((err) => {
        if (active) setError(err.message || 'Ошибка загрузки новостей');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredNews = query
    ? newsList.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          (item.excerpt || '').toLowerCase().includes(query)
      )
    : newsList;

  return (
    <>
      <AboutTabs
        pageTitle="О компании"
        breadcrumbCurrent="О компании"
        hideTitleOnMobile
      />

      <section className="page-section">
        <div className="container">
          <h2 className="section-title">
            Новости{query ? ` — поиск: «${searchParams.get('q')}»` : ''}
          </h2>

          {loading && <p>Загрузка новостей...</p>}
          {error && <div className="alert-error">{error}</div>}

          {!loading && !error && filteredNews.length === 0 && (
            <p style={{ color: 'var(--color-text-muted)' }}>
              Новостей пока нет.
            </p>
          )}

          {!loading && !error && filteredNews.length > 0 && (
            <div className="news-grid">
              {filteredNews.map((item) => (
                <Link
                  key={item.id}
                  to={`/news/${item.id}`}
                  className="news-card"
                >
                  <div className="news-card-img-wrap">
                    {item.image ? (
                      <img src={item.image} alt={item.title} />
                    ) : (
                      <div className="news-card-placeholder" aria-hidden="true" />
                    )}
                  </div>
                  <div className="news-card-date">{item.date}</div>
                  <h3 className="news-card-title">{item.title}</h3>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
