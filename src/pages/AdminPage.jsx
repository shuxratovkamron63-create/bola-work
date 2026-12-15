import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AboutTabs from '../components/AboutTabs.jsx';
import { newsApi, questionsApi, reviewsApi } from '../api/client.jsx';

function formatContentForTextarea(content) {
  if (!content) return '';
  try {
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed)) {
      return parsed
        .map((b) => (b.heading ? `${b.heading}\n${b.text}` : b.text))
        .join('\n\n');
    }
  } catch {
    // plain text
  }
  return String(content);
}

function serializeTextareaToBlocks(raw) {
  const chunks = raw
    .split(/\n\s*\n/)
    .map((c) => c.trim())
    .filter(Boolean);

  if (chunks.length === 0) return JSON.stringify([]);

  const blocks = chunks.map((chunk) => {
    const lines = chunk.split('\n');
    if (lines.length > 1) {
      return {
        heading: lines[0].trim(),
        text: lines.slice(1).join('\n').trim(),
      };
    }
    return { heading: '', text: chunk };
  });

  return JSON.stringify(blocks);
}

const SOURCE_LABELS = {
  contacts: 'Контакты («Написать нам»)',
  product: 'Страница товара',
  collection: 'Страница подборки',
};

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('news');

  const [news, setNews] = useState([]);
  const [editingNewsId, setEditingNewsId] = useState(null);
  const [newsTitle, setNewsTitle] = useState('');
  const [newsDate, setNewsDate] = useState('');
  const [newsImage, setNewsImage] = useState('');
  const [newsExcerpt, setNewsExcerpt] = useState('');
  const [newsContent, setNewsContent] = useState('');
  const [newsMsg, setNewsMsg] = useState('');

  const [reviews, setReviews] = useState([]);
  const [reviewFilter, setReviewFilter] = useState('all');

  const [questions, setQuestions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadAll = async () => {
    setLoading(true);
    setError('');
    try {
      const [n, r, q] = await Promise.all([
        newsApi.getAll(),
        reviewsApi.getAll(),
        questionsApi.getAll(),
      ]);
      setNews(n);
      setReviews(r);
      setQuestions(q);
    } catch (err) {
      setError(err.message || 'Ошибка загрузки данных админ-панели');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const resetNewsForm = () => {
    setEditingNewsId(null);
    setNewsTitle('');
    setNewsDate('');
    setNewsImage('');
    setNewsExcerpt('');
    setNewsContent('');
  };

  const handleSaveNews = async (e) => {
    e.preventDefault();
    if (!newsTitle.trim()) return;
    setNewsMsg('');
    setError('');

    const payload = {
      title: newsTitle.trim(),
      date: newsDate.trim(),
      image: newsImage.trim(),
      excerpt: newsExcerpt.trim(),
      content: serializeTextareaToBlocks(newsContent || newsExcerpt || newsTitle),
    };

    try {
      if (editingNewsId) {
        const updated = await newsApi.update(editingNewsId, payload);
        setNews((prev) => prev.map((item) => (item.id === editingNewsId ? updated : item)));
        setNewsMsg('Новость обновлена!');
      } else {
        const created = await newsApi.create(payload);
        setNews((prev) => [...prev, created]);
        setNewsMsg('Новость добавлена!');
      }
      resetNewsForm();
    } catch (err) {
      setError(err.message || 'Не удалось сохранить новость');
    }
  };

  const handleEditNews = (item) => {
    setEditingNewsId(item.id);
    setNewsTitle(item.title || '');
    setNewsDate(item.date || '');
    setNewsImage(item.image || '');
    setNewsExcerpt(item.excerpt || '');
    setNewsContent(formatContentForTextarea(item.content));
    setNewsMsg('');
  };

  const handleDeleteNews = async (id) => {
    try {
      await newsApi.remove(id);
      setNews((prev) => prev.filter((item) => item.id !== id));
      if (editingNewsId === id) resetNewsForm();
    } catch (err) {
      setError(err.message || 'Не удалось удалить новость');
    }
  };

  const handleDeleteReview = async (id) => {
    try {
      await reviewsApi.remove(id);
      setReviews((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message || 'Не удалось удалить отзыв');
    }
  };

  const handleToggleAnswered = async (item) => {
    try {
      const updated = await questionsApi.toggleAnswered(item.id, !item.answered);
      setQuestions((prev) => prev.map((q) => (q.id === item.id ? updated : q)));
    } catch (err) {
      setError(err.message || 'Не удалось обновить статус вопроса');
    }
  };

  const handleDeleteQuestion = async (id) => {
    try {
      await questionsApi.remove(id);
      setQuestions((prev) => prev.filter((q) => q.id !== id));
    } catch (err) {
      setError(err.message || 'Не удалось удалить вопрос');
    }
  };

  const filteredReviews =
    reviewFilter === 'all'
      ? reviews
      : reviews.filter((r) => r.type === reviewFilter);

  return (
    <>
      <AboutTabs pageTitle="Админ панель" breadcrumbCurrent="Админ панель" />

      <section className="page-section">
        <div className="container">
          <div className="admin-tabs">
            <button
              type="button"
              className={`admin-tab-btn ${activeTab === 'news' ? 'active' : ''}`}
              onClick={() => setActiveTab('news')}
            >
              Новости ({news.length})
            </button>
            <button
              type="button"
              className={`admin-tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              Отзывы ({reviews.length})
            </button>
            <button
              type="button"
              className={`admin-tab-btn ${activeTab === 'questions' ? 'active' : ''}`}
              onClick={() => setActiveTab('questions')}
            >
              Вопросы ({questions.length})
            </button>
          </div>

          {error && (
            <div className="alert-error" style={{ marginBottom: '20px' }}>
              {error}
            </div>
          )}

          {loading && <p>Загрузка данных...</p>}

          {!loading && activeTab === 'news' && (
            <div className="admin-panel-grid">
              <form className="admin-box" onSubmit={handleSaveNews}>
                <h3>
                  {editingNewsId ? 'Изменить новость' : 'Добавить новость'}
                </h3>
                <div className="review-form-grid">
                  <div>
                    <label className="field-label" htmlFor="admin-news-title">
                      Заголовок *
                    </label>
                    <input
                      id="admin-news-title"
                      type="text"
                      className="field-input"
                      value={newsTitle}
                      onChange={(e) => setNewsTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <label className="field-label" htmlFor="admin-news-date">
                      Дата (например: 3 марта 2022)
                    </label>
                    <input
                      id="admin-news-date"
                      type="text"
                      className="field-input"
                      placeholder="Оставьте пустым для текущей даты"
                      value={newsDate}
                      onChange={(e) => setNewsDate(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="field-label" htmlFor="admin-news-image">
                      URL картинки (необязательно)
                    </label>
                    <input
                      id="admin-news-image"
                      type="text"
                      className="field-input"
                      placeholder="/images/news-summer.jpg"
                      value={newsImage}
                      onChange={(e) => setNewsImage(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="field-label" htmlFor="admin-news-excerpt">
                      Краткое описание
                    </label>
                    <textarea
                      id="admin-news-excerpt"
                      className="field-textarea"
                      style={{ minHeight: '72px' }}
                      value={newsExcerpt}
                      onChange={(e) => setNewsExcerpt(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="field-label" htmlFor="admin-news-content">
                      Текст статьи (абзацы через пустую строку)
                    </label>
                    <textarea
                      id="admin-news-content"
                      className="field-textarea"
                      style={{ minHeight: '130px' }}
                      value={newsContent}
                      onChange={(e) => setNewsContent(e.target.value)}
                    />
                  </div>

                  {newsMsg && <div className="alert-success">{newsMsg}</div>}

                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <button type="submit" className="btn-yellow">
                      {editingNewsId ? 'СОХРАНИТЬ' : 'ДОБАВИТЬ'}
                    </button>
                    {editingNewsId && (
                      <button
                        type="button"
                        className="btn-outline"
                        onClick={resetNewsForm}
                      >
                        Отмена
                      </button>
                    )}
                  </div>
                </div>
              </form>

              <div className="admin-list">
                {news.length === 0 && (
                  <p style={{ color: 'var(--color-text-muted)' }}>
                    Новостей в базе нет.
                  </p>
                )}
                {news.map((item) => (
                  <div key={item.id} className="admin-item-card">
                    <div>
                      <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                        #{item.id} • {item.date}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '14px', margin: '4px 0' }}>
                        {item.title}
                      </div>
                      {item.excerpt && (
                        <div style={{ fontSize: '12px', color: '#5b606e' }}>
                          {item.excerpt}
                        </div>
                      )}
                    </div>

                    <div className="admin-item-actions">
                      <Link to={`/news/${item.id}`} className="btn-small">
                        Открыть
                      </Link>
                      <button
                        type="button"
                        className="btn-small"
                        onClick={() => handleEditNews(item)}
                      >
                        Изменить
                      </button>
                      <button
                        type="button"
                        className="btn-small btn-small-danger"
                        onClick={() => handleDeleteNews(item.id)}
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!loading && activeTab === 'reviews' && (
            <div>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`btn-small ${reviewFilter === 'all' ? 'active' : ''}`}
                  style={
                    reviewFilter === 'all'
                      ? { background: 'var(--color-navy)', color: '#fff' }
                      : undefined
                  }
                  onClick={() => setReviewFilter('all')}
                >
                  Все ({reviews.length})
                </button>
                <button
                  type="button"
                  className="btn-small"
                  style={
                    reviewFilter === 'store'
                      ? { background: 'var(--color-navy)', color: '#fff' }
                      : undefined
                  }
                  onClick={() => setReviewFilter('store')}
                >
                  О магазине ({reviews.filter((r) => r.type === 'store').length})
                </button>
                <button
                  type="button"
                  className="btn-small"
                  style={
                    reviewFilter === 'product'
                      ? { background: 'var(--color-navy)', color: '#fff' }
                      : undefined
                  }
                  onClick={() => setReviewFilter('product')}
                >
                  О товаре ({reviews.filter((r) => r.type === 'product').length})
                </button>
              </div>

              <div className="admin-list">
                {filteredReviews.length === 0 && (
                  <p style={{ color: 'var(--color-text-muted)' }}>
                    Отзывов в этой категории пока нет.
                  </p>
                )}

                {filteredReviews.map((rev) => (
                  <div key={rev.id} className="admin-item-card">
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
                        <span
                          className={`badge ${
                            rev.type === 'product' ? 'badge-product' : 'badge-store'
                          }`}
                        >
                          {rev.type === 'product'
                            ? `О товаре${rev.product_name ? `: ${rev.product_name}` : ''}`
                            : 'О магазине'}
                        </span>
                        <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                          {rev.date}
                        </span>
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '4px' }}>
                        {rev.author_name}
                      </div>
                      <div style={{ fontSize: '13px', color: '#4f5463' }}>
                        {rev.text}
                      </div>
                    </div>

                    <div className="admin-item-actions">
                      <button
                        type="button"
                        className="btn-small btn-small-danger"
                        onClick={() => handleDeleteReview(rev.id)}
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!loading && activeTab === 'questions' && (
            <div className="admin-list">
              {questions.length === 0 && (
                <p style={{ color: 'var(--color-text-muted)' }}>
                  Вопросов пока нет.
                </p>
              )}

              {questions.map((q) => (
                <div key={q.id} className="admin-item-card">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
                      <span
                        className={`badge ${
                          q.answered ? 'badge-answered' : 'badge-pending'
                        }`}
                      >
                        {q.answered ? 'Отвечено' : 'Не отвечено'}
                      </span>
                      <span className="badge badge-store">
                        {SOURCE_LABELS[q.source] || q.source}
                      </span>
                      <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                        {q.created_at}
                      </span>
                    </div>

                    <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '4px' }}>
                      {q.name}
                    </div>

                    <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '8px' }}>
                      {q.phone && <span>Тел: {q.phone} • </span>}
                      {q.email && <span>E-mail: {q.email}</span>}
                    </div>

                    <div style={{ fontSize: '13px', color: 'var(--color-text)', whiteSpace: 'pre-line' }}>
                      {q.question}
                    </div>
                  </div>

                  <div className="admin-item-actions">
                    <button
                      type="button"
                      className={`btn-small ${q.answered ? '' : 'btn-small-success'}`}
                      onClick={() => handleToggleAnswered(q)}
                    >
                      {q.answered ? 'Снять «Отвечено»' : 'Отметить «Отвечено»'}
                    </button>
                    <button
                      type="button"
                      className="btn-small btn-small-danger"
                      onClick={() => handleDeleteQuestion(q.id)}
                    >
                      Удалить
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
