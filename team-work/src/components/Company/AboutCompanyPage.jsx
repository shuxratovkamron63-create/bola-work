import { useState } from 'react';
import { reviewsApi } from '../../api/contentStorage.jsx';
import { useAskQuestion } from '../../context/askQuestionHook.jsx';
import AboutTabs from './AboutTabs.jsx';
import ShowroomAddressBlock from './ShowroomAddressBlock.jsx';

export default function AboutCompanyPage({ onNavigate }) {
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
    setProductSaved('Отзыв о товаре добавлен в базу.');
  };

  return (
    <>
      <AboutTabs
        activeTab="about"
        onNavigate={onNavigate}
        pageTitle="О компании"
        breadcrumbCurrent="О компании"
      />

      <section className="lala-company-section">
        <div className="lala-showcase-grid" style={{ marginBottom: '36px' }}>
          <div className="lala-showcase-card">
            <div>
              <span className="lala-showcase-tag">Страница товара</span>
              <h3 style={{ margin: '12px 0 6px', fontSize: '16px' }}>
                Летний конверт на выписку «Нежность»
              </h3>
              <p className="lala-muted" style={{ margin: 0 }}>
                100% органический хлопок, размер 0–3 мес. Вы можете задать вопрос
                менеджеру прямо со страницы товара.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="lala-btn-yellow"
                onClick={() =>
                  openAskQuestion('product', 'Товар: Летний конверт «Нежность»')
                }
              >
                Задать вопрос
              </button>
              <button
                type="button"
                className="lala-btn-outline"
                onClick={() => onNavigate('news')}
              >
                Смотреть новости
              </button>
            </div>

            <form
              onSubmit={handleAddProductReview}
              style={{
                borderTop: '1px solid #e6e7ec',
                paddingTop: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <span style={{ fontSize: '12px', fontWeight: 600 }}>
                Оставить отзыв о товаре:
              </span>
              <input
                type="text"
                className="lala-field-input"
                placeholder="Имя покупателя"
                value={productAuthor}
                onChange={(e) => setProductAuthor(e.target.value)}
              />
              <input
                type="text"
                className="lala-field-input"
                placeholder="Текст отзыва о товаре"
                value={productReview}
                onChange={(e) => setProductReview(e.target.value)}
              />
              {productSaved && <div className="lala-alert-success">{productSaved}</div>}
              <button
                type="submit"
                className="lala-btn-outline"
                style={{ alignSelf: 'flex-start' }}
              >
                Добавить отзыв о товаре
              </button>
            </form>
          </div>

          <div className="lala-showcase-card">
            <div>
              <span className="lala-showcase-tag">Страница подборки</span>
              <h3 style={{ margin: '12px 0 6px', fontSize: '16px' }}>
                Подборка: Готовимся к летней выписке 2022
              </h3>
              <p className="lala-muted" style={{ margin: 0 }}>
                Комплекты, конверты, боди и муслиновые пеленки. Нужна помощь с
                выбором? Откройте окно «Задать вопрос».
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="lala-btn-yellow"
                onClick={() =>
                  openAskQuestion('collection', 'Подборка: Летняя выписка 2022')
                }
              >
                Задать вопрос
              </button>
              <button
                type="button"
                className="lala-btn-outline"
                onClick={() => onNavigate('reviews')}
              >
                Отзывы о магазине
              </button>
            </div>
          </div>
        </div>

        <h2 className="lala-company-title">Адрес шоурума</h2>
        <ShowroomAddressBlock />
      </section>
    </>
  );
}
