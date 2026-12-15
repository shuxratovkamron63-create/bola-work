import { useEffect, useState } from 'react';
import { newsApi, questionsApi, reviewsApi } from '../../api/contentStorage.jsx';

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

export default function AdminContentPage({ onOpenNews }) {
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

  useEffect(() => {
    let active = true;
    Promise.all([newsApi.getAll(), reviewsApi.getAll(), questionsApi.getAll()])
      .then(([n, r, q]) => {
        if (!active) return;
        setNews(n);
        setReviews(r);
        setQuestions(q);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Ошибка загрузки данных');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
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
    await newsApi.remove(id);
    setNews((prev) => prev.filter((item) => item.id !== id));
    if (editingNewsId === id) resetNewsForm();
  };

  const handleDeleteReview = async (id) => {
    await reviewsApi.remove(id);
    setReviews((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleAnswered = async (item) => {
    const updated = await questionsApi.toggleAnswered(item.id, !item.answered);
    setQuestions((prev) => prev.map((q) => (q.id === item.id ? updated : q)));
  };

  const handleDeleteQuestion = async (id) => {
    await questionsApi.remove(id);
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  const filteredReviews =
    reviewFilter === 'all' ? reviews : reviews.filter((r) => r.type === reviewFilter);

  return (
    <section className="lala-company-section" style={{ paddingTop: '8px' }}>
      <h2 className="lala-company-title">Админ: Новости, Отзывы и Вопросы</h2>

      <div className="lala-admin-tabs">
        <button
          type="button"
          className={`lala-admin-tab-btn ${activeTab === 'news' ? 'active' : ''}`}
          onClick={() => setActiveTab('news')}
        >
          Новости ({news.length})
        </button>
        <button
          type="button"
          className={`lala-admin-tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
          onClick={() => setActiveTab('reviews')}
        >
          Отзывы ({reviews.length})
        </button>
        <button
          type="button"
          className={`lala-admin-tab-btn ${activeTab === 'questions' ? 'active' : ''}`}
          onClick={() => setActiveTab('questions')}
        >
          Вопросы ({questions.length})
        </button>
      </div>

      {error && (
        <div className="lala-alert-error" style={{ marginBottom: '16px' }}>
          {error}
        </div>
      )}
      {loading && <p>Загрузка данных...</p>}

      {!loading && activeTab === 'news' && (
        <div className="lala-admin-grid">
          <form className="lala-admin-box" onSubmit={handleSaveNews}>
            <h3>{editingNewsId ? 'Изменить новость' : 'Добавить новость'}</h3>
            <div className="lala-review-form-grid">
              <div>
                <label className="lala-field-label" htmlFor="admin-news-title">
                  Заголовок *
                </label>
                <input
                  id="admin-news-title"
                  type="text"
                  className="lala-field-input"
                  value={newsTitle}
                  onChange={(e) => setNewsTitle(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="lala-field-label" htmlFor="admin-news-date">
                  Дата (например: 3 марта 2022)
                </label>
                <input
                  id="admin-news-date"
                  type="text"
                  className="lala-field-input"
                  placeholder="Оставьте пустым для текущей даты"
                  value={newsDate}
                  onChange={(e) => setNewsDate(e.target.value)}
                />
              </div>

              <div>
                <label className="lala-field-label" htmlFor="admin-news-image">
                  URL картинки (необязательно)
                </label>
                <input
                  id="admin-news-image"
                  type="text"
                  className="lala-field-input"
                  placeholder="/images/news-summer.jpg"
                  value={newsImage}
                  onChange={(e) => setNewsImage(e.target.value)}
                />
              </div>

              <div>
                <label className="lala-field-label" htmlFor="admin-news-excerpt">
                  Краткое описание
                </label>
                <textarea
                  id="admin-news-excerpt"
                  className="lala-field-textarea"
                  style={{ minHeight: '72px' }}
                  value={newsExcerpt}
                  onChange={(e) => setNewsExcerpt(e.target.value)}
                />
              </div>

              <div>
                <label className="lala-field-label" htmlFor="admin-news-content">
                  Текст статьи (абзацы через пустую строку)
                </label>
                <textarea
                  id="admin-news-content"
                  className="lala-field-textarea"
                  style={{ minHeight: '120px' }}
                  value={newsContent}
                  onChange={(e) => setNewsContent(e.target.value)}
                />
              </div>

              {newsMsg && <div className="lala-alert-success">{newsMsg}</div>}

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button type="submit" className="lala-btn-yellow">
                  {editingNewsId ? 'СОХРАНИТЬ' : 'ДОБАВИТЬ'}
                </button>
                {editingNewsId && (
                  <button
                    type="button"
                    className="lala-btn-outline"
                    onClick={resetNewsForm}
                  >
                    Отмена
                  </button>
                )}
              </div>
            </div>
          </form>

          <div className="lala-admin-list">
            {news.map((item) => (
              <div key={item.id} className="lala-admin-item-card">
                <div>
                  <div style={{ fontSize: '11px', color: '#8e93a0' }}>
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

                <div className="lala-admin-item-actions">
                  {onOpenNews && (
                    <button
                      type="button"
                      className="lala-btn-small"
                      onClick={() => onOpenNews(item.id)}
                    >
                      Открыть
                    </button>
                  )}
                  <button
                    type="button"
                    className="lala-btn-small"
                    onClick={() => handleEditNews(item)}
                  >
                    Изменить
                  </button>
                  <button
                    type="button"
                    className="lala-btn-small lala-btn-small-danger"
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
              className="lala-btn-small"
              style={
                reviewFilter === 'all'
                  ? { background: '#2e3342', color: '#fff', borderColor: '#2e3342' }
                  : undefined
              }
              onClick={() => setReviewFilter('all')}
            >
              Все ({reviews.length})
            </button>
            <button
              type="button"
              className="lala-btn-small"
              style={
                reviewFilter === 'store'
                  ? { background: '#2e3342', color: '#fff', borderColor: '#2e3342' }
                  : undefined
              }
              onClick={() => setReviewFilter('store')}
            >
              О магазине ({reviews.filter((r) => r.type === 'store').length})
            </button>
            <button
              type="button"
              className="lala-btn-small"
              style={
                reviewFilter === 'product'
                  ? { background: '#2e3342', color: '#fff', borderColor: '#2e3342' }
                  : undefined
              }
              onClick={() => setReviewFilter('product')}
            >
              О товаре ({reviews.filter((r) => r.type === 'product').length})
            </button>
          </div>

          <div className="lala-admin-list">
            {filteredReviews.length === 0 && (
              <p className="lala-muted">Отзывов в этой категории пока нет.</p>
            )}
            {filteredReviews.map((rev) => (
              <div key={rev.id} className="lala-admin-item-card">
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      flexWrap: 'wrap',
                      marginBottom: '6px',
                    }}
                  >
                    <span
                      className={`lala-badge ${
                        rev.type === 'product' ? 'lala-badge-product' : 'lala-badge-store'
                      }`}
                    >
                      {rev.type === 'product'
                        ? `О товаре${rev.product_name ? `: ${rev.product_name}` : ''}`
                        : 'О магазине'}
                    </span>
                    <span style={{ fontSize: '12px', color: '#8e93a0' }}>{rev.date}</span>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '4px' }}>
                    {rev.author_name}
                  </div>
                  <div style={{ fontSize: '13px', color: '#4f5463' }}>{rev.text}</div>
                </div>

                <div className="lala-admin-item-actions">
                  <button
                    type="button"
                    className="lala-btn-small lala-btn-small-danger"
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
        <div className="lala-admin-list">
          {questions.length === 0 && <p className="lala-muted">Вопросов пока нет.</p>}
          {questions.map((q) => (
            <div key={q.id} className="lala-admin-item-card">
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    flexWrap: 'wrap',
                    marginBottom: '6px',
                  }}
                >
                  <span
                    className={`lala-badge ${
                      q.answered ? 'lala-badge-answered' : 'lala-badge-pending'
                    }`}
                  >
                    {q.answered ? 'Отвечено' : 'Не отвечено'}
                  </span>
                  <span className="lala-badge lala-badge-store">
                    {SOURCE_LABELS[q.source] || q.source}
                  </span>
                  <span style={{ fontSize: '11px', color: '#8e93a0' }}>
                    {q.created_at}
                  </span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '4px' }}>
                  {q.name}
                </div>
                <div style={{ fontSize: '12px', color: '#8e93a0', marginBottom: '8px' }}>
                  {q.phone && <span>Тел: {q.phone} • </span>}
                  {q.email && <span>E-mail: {q.email}</span>}
                </div>
                <div style={{ fontSize: '13px', color: '#2f3443', whiteSpace: 'pre-line' }}>
                  {q.question}
                </div>
              </div>

              <div className="lala-admin-item-actions">
                <button
                  type="button"
                  className={`lala-btn-small ${q.answered ? '' : 'lala-btn-small-success'}`}
                  onClick={() => handleToggleAnswered(q)}
                >
                  {q.answered ? 'Снять «Отвечено»' : 'Отметить «Отвечено»'}
                </button>
                <button
                  type="button"
                  className="lala-btn-small lala-btn-small-danger"
                  onClick={() => handleDeleteQuestion(q.id)}
                >
                  Удалить
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
