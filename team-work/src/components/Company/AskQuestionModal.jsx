import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { questionsApi } from '../../api/contentStorage.jsx';
import { useAskQuestion } from '../../context/askQuestionHook.jsx';

function AskQuestionDialog({ source, subjectHint, closeAskQuestion }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [question, setQuestion] = useState(
    subjectHint ? `Вопрос по: ${subjectHint}\n` : ''
  );
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeAskQuestion();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeAskQuestion]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !question.trim()) {
      setStatus({ type: 'error', message: 'Пожалуйста, заполните имя и вопрос.' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: '', message: '' });
    try {
      await questionsApi.create({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        question: question.trim(),
        source,
      });
      setStatus({
        type: 'success',
        message: 'Ваш вопрос отправлен и сохранен! Мы скоро свяжемся с вами.',
      });
      setName('');
      setPhone('');
      setEmail('');
      setQuestion('');
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Не удалось отправить вопрос.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="lala-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ask-question-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAskQuestion();
      }}
    >
      <div className="lala-modal-card">
        <button
          type="button"
          className="lala-modal-close-btn"
          aria-label="Закрыть окно"
          onClick={closeAskQuestion}
        >
          <X size={22} strokeWidth={1.8} />
        </button>

        <h2 id="ask-question-title" className="lala-modal-title">
          Задать вопрос
        </h2>

        <form className="lala-modal-form" onSubmit={handleSubmit}>
          <div>
            <label className="lala-field-label" htmlFor="ask-name">
              Ваше имя
            </label>
            <input
              id="ask-name"
              type="text"
              className="lala-field-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="lala-field-label" htmlFor="ask-phone">
              Телефон
            </label>
            <input
              id="ask-phone"
              type="tel"
              className="lala-field-input"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div>
            <label className="lala-field-label" htmlFor="ask-email">
              E-mail
            </label>
            <input
              id="ask-email"
              type="email"
              className="lala-field-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="lala-field-label" htmlFor="ask-question">
              Вопрос
            </label>
            <textarea
              id="ask-question"
              className="lala-field-textarea"
              rows={4}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              required
            />
          </div>

          {status.message && (
            <div className={status.type === 'success' ? 'lala-alert-success' : 'lala-alert-error'}>
              {status.message}
            </div>
          )}

          <div className="lala-modal-submit-wrap">
            <button type="submit" className="lala-btn-yellow" disabled={submitting}>
              {submitting ? 'ОТПРАВКА...' : 'ОТПРАВИТЬ'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AskQuestionModal() {
  const { isOpen, source, subjectHint, closeAskQuestion } = useAskQuestion();
  if (!isOpen) return null;
  return (
    <AskQuestionDialog
      key={`${source}-${subjectHint}`}
      source={source}
      subjectHint={subjectHint}
      closeAskQuestion={closeAskQuestion}
    />
  );
}
