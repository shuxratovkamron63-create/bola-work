import { useState } from 'react';
import { Link } from 'react-router-dom';
import AboutTabs from '../components/AboutTabs.jsx';
import ShowroomAddressBlock from '../components/ShowroomAddressBlock.jsx';
import { useAskQuestion } from '../context/AskQuestionContext.jsx';
import { reviewsApi } from '../api/client.jsx';

export default function HomePage() {
  const { openAskQuestion } = useAskQuestion();
  const [productAuthor, setProductAuthor] = useState('');
  const [productReview, setProductReview] = useState('');
  const [productSaved, setProductSaved] = useState('');

  const handleAddProductReview = async (e) => {
    e.preventDefault();
    if (!productAuthor.trim() || !productReview.trim()) return;
    await reviewsApi.create({
      author_name: productAuthor.trim(),
      text: productReview.trim(),
      type: 'product',
      product_name: 'Летний конверт на выписку «Нежность»',
    });
    setProductAuthor('');
    setProductReview('');
    setProductSaved('Отзыв о товаре добавлен в базу (виден в Админ панели).');
  };

  return (
    <>
      <AboutTabs pageTitle="О компании" breadcrumbCurrent="О компании" />

      <section className="home-showcase-section">
        <div className="container">
          <h2 className="section-title">
            Демонстрация интеграции («Товар» и «Подборка»)
          </h2>
          <div className="showcase-cards-grid">
            <div className="showcase-card">
              <div>
                <span className="showcase-tag">Страница товара</span>
                <h3 style={{ margin: '12px 0 6px', fontSize: '16px' }}>
                  Летний конверт на выписку «Нежность»
                </h3>
                <p style={{ margin: 0, fontSize: '13px', color: 'var(--color-text-muted)' }}>
                  100% органический хлопок, размер 0–3 мес. Вы можете задать вопрос
                  менеджеру прямо со страницы товара.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-yellow"
                  onClick={() =>
                    openAskQuestion('product', 'Товар: Летний конверт «Нежность»')
                  }
                >
                  Задать вопрос
                </button>
                <Link to="/news" className="btn-outline">
                  Смотреть новости
                </Link>
              </div>

              <form
                onSubmit={handleAddProductReview}
                style={{
                  borderTop: '1px solid var(--color-border)',
                  paddingTop: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <span style={{ fontSize: '12px', fontWeight: 600 }}>
                  Быстрый отзыв о товаре (для теста Админ панели):
                </span>
                <input
                  type="text"
                  className="field-input"
                  placeholder="Имя покупателя"
                  value={productAuthor}
                  onChange={(e) => setProductAuthor(e.target.value)}
                />
                <input
                  type="text"
                  className="field-input"
                  placeholder="Текст отзыва о товаре"
                  value={productReview}
                  onChange={(e) => setProductReview(e.target.value)}
                />
                {productSaved && <div className="alert-success">{productSaved}</div>}
                <button type="submit" className="btn-outline" style={{ alignSelf: 'flex-start' }}>
                  Добавить отзыв о товаре
                </button>
              </form>
            </div>

            <div className="showcase-card">
              <div>
                <span className="showcase-tag">Страница подборки</span>
                <h3 style={{ margin: '12px 0 6px', fontSize: '16px' }}>
                  Подборка: Готовимся к летней выписке 2022
                </h3>
                <p style={{ margin: 0, fontSize: '13px', color: 'var(--color-text-muted)' }}>
                  Комплекты, конверты, боди и муслиновые пеленки. Нужна помощь с
                  выбором комплекта? Откройте окно «Задать вопрос».
                </p>
              </div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-yellow"
                  onClick={() =>
                    openAskQuestion('collection', 'Подборка: Летняя выписка 2022')
                  }
                >
                  Задать вопрос
                </button>
                <Link to="/reviews" className="btn-outline">
                  Отзывы о магазине
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container" style={{ marginBottom: '20px' }}>
          <h2 className="section-title" style={{ marginBottom: '8px' }}>
            Адрес шоурума
          </h2>
        </div>
        <ShowroomAddressBlock />
      </section>
    </>
  );
}
