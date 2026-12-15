import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { newsApi } from '../api/client.jsx';
import AboutTabs from '../components/AboutTabs.jsx';

function parseArticleBlocks(content) {
  if (!content) return [];
  try {
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Plain text fallback
  }
  return String(content)
    .split('\n\n')
    .filter((chunk) => chunk.trim())
    .map((chunk) => ({ heading: '', text: chunk.trim() }));
}

export default function NewsDetailPage() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    newsApi
      .getById(id)
      .then((data) => {
        if (active) {
          setArticle(data);
          setError('');
        }
      })
      .catch((err) => {
        if (active) setError(err.message || 'Новость не найдена');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const blocks = article ? parseArticleBlocks(article.content) : [];

  return (
    <>
      <AboutTabs
        pageTitle="О компании"
        breadcrumbCurrent={
          article ? `О компании - Новости - ${article.title}` : 'О компании - Новость'
        }
        hideTitleOnMobile
      />

      <section className="page-section">
        <div className="container">
          {loading && <p>Загрузка новости...</p>}
          {error && (
            <div>
              <div className="alert-error" style={{ marginBottom: '16px' }}>
                {error}
              </div>
              <Link to="/news" className="btn-outline">
                ← Вернуться к новостям
              </Link>
            </div>
          )}

          {!loading && !error && article && (
            <article className="news-detail-article">
              <h2 className="news-detail-title">{article.title}</h2>
              <div className="news-detail-date">{article.date}</div>

              {article.excerpt && (
                <p className="news-detail-excerpt">{article.excerpt}</p>
              )}

              <div className="news-detail-banner">
                {article.image ? (
                  <img src={article.image} alt={article.title} />
                ) : (
                  <span className="news-detail-banner-placeholder">
                    Место для картинки
                  </span>
                )}
              </div>

              <div className="news-detail-blocks">
                {blocks.map((block, index) => (
                  <div key={index} className="news-detail-block">
                    {block.heading && <h2>{block.heading}</h2>}
                    {block.text && <p>{block.text}</p>}
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '36px' }}>
                <Link to="/news" className="btn-outline">
                  ← Все новости
                </Link>
              </div>
            </article>
          )}
        </div>
      </section>
    </>
  );
}
