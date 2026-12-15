import { useEffect, useRef, useState } from 'react';
import { reviewsApi } from '../api/client.jsx';
import AboutTabs from '../components/AboutTabs.jsx';

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showEmptyForm, setShowEmptyForm] = useState(false);

  const [authorName, setAuthorName] = useState('');
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const formRef = useRef(null);

  const loadStoreReviews = () => {
    setLoading(true);
    reviewsApi
      .getAll('store')
      .then((data) => {
        setReviews(data);
        setError('');
      })
      .catch((err) => {
        setError(err.message || 'Ошибка загрузки отзывов');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    loadStoreReviews();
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
    <form ref={formRef} className="review-form-card" onSubmit={handleSubmit}>
      <div className="review-form-grid">
        <div>
          <label className="field-label" htmlFor="review-author">
            Ваше имя
          </label>
          <input
            id="review-author"
            type="text"
            className="field-input"
            placeholder="Иван Иванов"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="field-label" htmlFor="review-text">
            Ваш отзыв
          </label>
          <textarea
            id="review-text"
            className="field-textarea"
            placeholder="Ваш отзыв"
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
          />
        </div>

        {submitMessage && <div className="alert-success">{submitMessage}</div>}
        {error && <div className="alert-error">{error}</div>}

        <div>
          <button type="submit" className="btn-yellow" disabled={submitting}>
            {submitting ? 'ОТПРАВКА...' : 'ОТПРАВИТЬ'}
          </button>
        </div>
      </div>
    </form>
  );

  return (
    <>
      <AboutTabs
        pageTitle="О компании"
        breadcrumbCurrent="О компании"
        hideTitleOnMobile
      />

      <section className="page-section">
        <div className="container">
          {loading && <p>Загрузка отзывов...</p>}

          {!loading && reviews.length === 0 && (
            <>
              <div className="reviews-empty-state">
                <h2>Отзывы</h2>
                <p className="reviews-empty-sub">Нет отзывов</p>
                {!showEmptyForm && (
                  <button
                    type="button"
                    className="btn-yellow"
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
            <div className="reviews-list-wrap">
              <h2 className="section-title">Отзывы</h2>

              <div className="reviews-list">
                {reviews.map((rev) => (
                  <div key={rev.id} className="review-item">
                    <div className="review-item-header">
                      <span className="review-author">{rev.author_name}</span>
                      <span className="review-date">{rev.date}</span>
                    </div>
                    <p className="review-text">{rev.text}</p>
                  </div>
                ))}
              </div>

              {renderForm()}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
