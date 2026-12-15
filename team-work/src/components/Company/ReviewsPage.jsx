import { useEffect, useRef, useState } from 'react';
import { reviewsApi } from '../../api/contentStorage.jsx';
import AboutTabs from './AboutTabs.jsx';

export default function ReviewsPage({ onNavigate }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showEmptyForm, setShowEmptyForm] = useState(false);

  const [authorName, setAuthorName] = useState('');
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const formRef = useRef(null);

  useEffect(() => {
    let active = true;
    reviewsApi
      .getAll('store')
      .then((data) => {
        if (active) setReviews(data);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Ошибка загрузки отзывов');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleOpenEmptyForm = () => {
    setShowEmptyForm(true);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 50);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!authorName.trim() || !text.trim()) {
      setError('Пожалуйста, укажите имя и текст отзыва.');
      return;
    }
    setSubmitting(true);
    setError('');
    setSubmitMessage('');
    try {
      const created = await reviewsApi.create({
        author_name: authorName.trim(),
        text: text.trim(),
        type: 'store',
      });
      setReviews((prev) => [created, ...prev]);
      setAuthorName('');
      setText('');
      setShowEmptyForm(false);
      setSubmitMessage('Спасибо! Ваш отзыв добавлен.');
    } catch (err) {
      setError(err.message || 'Не удалось сохранить отзыв.');
    } finally {
      setSubmitting(false);
    }
  };

  const renderForm = () => (
    <form ref={formRef} className="lala-review-form-card" onSubmit={handleSubmit}>
      <div className="lala-review-form-grid">
        <div>
          <label className="lala-field-label" htmlFor="review-author">
            Ваше имя
          </label>
          <input
            id="review-author"
            type="text"
            className="lala-field-input"
            placeholder="Иван Иванов"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="lala-field-label" htmlFor="review-text">
            Ваш отзыв
          </label>
          <textarea
            id="review-text"
            className="lala-field-textarea"
            placeholder="Текст вашего отзыва"
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
          />
        </div>

        {submitMessage && <div className="lala-alert-success">{submitMessage}</div>}
        {error && <div className="lala-alert-error">{error}</div>}

        <div>
          <button type="submit" className="lala-btn-yellow" disabled={submitting}>
            {submitting ? 'ОТПРАВКА...' : 'ОТПРАВИТЬ'}
          </button>
        </div>
      </div>
    </form>
  );

  return (
    <>
      <AboutTabs
        activeTab="reviews"
        onNavigate={onNavigate}
        pageTitle="О компании"
        breadcrumbCurrent="О компании"
        hideTitleOnMobile
      />

      <section className="lala-company-section">
        {loading && <p>Загрузка отзывов...</p>}

        {!loading && reviews.length === 0 && (
          <>
            <div className="lala-reviews-empty-state">
              <h2>Отзывы</h2>
              <p className="lala-reviews-empty-sub">Нет отзывов</p>
              {!showEmptyForm && (
                <button
                  type="button"
                  className="lala-btn-yellow"
                  onClick={handleOpenEmptyForm}
                >
                  ОСТАВИТЬ ОТЗЫВ
                </button>
              )}
            </div>
            {showEmptyForm && (
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                {renderForm()}
              </div>
            )}
          </>
        )}

        {!loading && reviews.length > 0 && (
          <div className="lala-reviews-list-wrap">
            <h2 className="lala-company-title">Отзывы</h2>

            <div className="lala-reviews-list">
              {reviews.map((rev) => (
                <div key={rev.id} className="lala-review-item">
                  <div className="lala-review-item-header">
                    <span className="lala-review-author">{rev.author_name}</span>
                    <span className="lala-review-date">{rev.date}</span>
                  </div>
                  <p className="lala-review-text">{rev.text}</p>
                </div>
              ))}
            </div>

            {renderForm()}
          </div>
        )}
      </section>
    </>
  );
}
