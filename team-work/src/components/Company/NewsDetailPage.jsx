import { useEffect, useState } from 'react';
import { newsApi } from '../../api/contentStorage.jsx';
import AboutTabs from './AboutTabs.jsx';

function parseArticleBlocks(content) {
  if (!content) return [];
  try {
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // plain text fallback
  }
  return String(content)
    .split('\n\n')
    .filter((chunk) => chunk.trim())
    .map((chunk) => ({ heading: '', text: chunk.trim() }));
}

export default function NewsDetailPage({ newsId, onNavigate }) {
  const [state, setState] = useState({
    loadedFor: null,
    article: null,
    error: '',
  });

  useEffect(() => {
    let active = true;
    newsApi
      .getById(newsId)
      .then((data) => {
        if (active) {
          setState({ loadedFor: newsId, article: data, error: '' });
        }
      })
      .catch((err) => {
        if (active) {
          setState({
            loadedFor: newsId,
            article: null,
            error: err.message || 'Новость не найдена',
          });
        }
      });
    return () => {
      active = false;
    };
  }, [newsId]);

  const loading = state.loadedFor !== newsId;
  const article = loading ? null : state.article;
  const error = loading ? '' : state.error;
  const blocks = article ? parseArticleBlocks(article.content) : [];

  return (
    <>
      <AboutTabs
        activeTab="news"
        onNavigate={onNavigate}
        pageTitle="О компании"
        breadcrumbCurrent={
          article ? `О компании - Новости - ${article.title}` : 'О компании - Новость'
        }
        hideTitleOnMobile
      />

      <section className="lala-company-section">
        {loading && <p>Загрузка новости...</p>}
        {error && (
          <div>
            <div className="lala-alert-error" style={{ marginBottom: '16px' }}>
              {error}
            </div>
            <button
              type="button"
              className="lala-btn-outline"
              onClick={() => onNavigate('news')}
            >
              ← Вернуться к новостям
            </button>
          </div>
        )}

        {!loading && !error && article && (
          <article className="lala-news-detail-article">
            <h2 className="lala-news-detail-title">{article.title}</h2>
            <div className="lala-news-detail-date">{article.date}</div>

            {article.excerpt && (
              <p className="lala-news-detail-excerpt">{article.excerpt}</p>
            )}

            <div className="lala-news-detail-banner">
              {article.image ? (
                <img src={article.image} alt={article.title} />
              ) : (
                <span className="lala-news-detail-banner-placeholder">
                  Место для картинки
                </span>
              )}
            </div>

            <div className="lala-news-detail-blocks">
              {blocks.map((block, index) => (
                <div key={index} className="lala-news-detail-block">
                  {block.heading && <h2>{block.heading}</h2>}
                  {block.text && <p>{block.text}</p>}
                </div>
              ))}
            </div>

            <div style={{ marginTop: '32px' }}>
              <button
                type="button"
                className="lala-btn-outline"
                onClick={() => onNavigate('news')}
              >
                ← Все новости
              </button>
            </div>
          </article>
        )}
      </section>
    </>
  );
}
