import { useAskQuestion } from '../../context/askQuestionHook.jsx';

export default function ShowroomAddressBlock() {
  const { openAskQuestion } = useAskQuestion();

  return (
    <section className="lala-showroom-wrapper" aria-label="Адрес шоурума">
      <div className="lala-showroom-desktop-layout">
        <div className="lala-showroom-info-card">
          <div className="lala-showroom-info-row">
            <span className="lala-showroom-label">Адрес шоурума:</span>
            <span className="lala-showroom-value lala-showroom-value-strong">
              Адрес шоурума: г. Москва, Электролитный проезд 3Б стр 6
            </span>
          </div>

          <div className="lala-showroom-info-row">
            <span className="lala-showroom-label">Метро:</span>
            <span className="lala-showroom-value">Нагорная</span>
          </div>

          <div className="lala-showroom-info-row">
            <span className="lala-showroom-label">Режим работы:</span>
            <span className="lala-showroom-value">Вторник-суббота : 10:00-19:00</span>
          </div>

          <div className="lala-showroom-info-row">
            <span className="lala-showroom-label">Выходные:</span>
            <span className="lala-showroom-value">Воскресенье, понедельник : выходной</span>
          </div>

          <div className="lala-showroom-info-row">
            <span className="lala-showroom-label">Телефон:</span>
            <a href="tel:+79163613000" className="lala-showroom-value lala-showroom-value-strong">
              +7 916 361-30-00
            </a>
          </div>

          <div className="lala-showroom-info-row">
            <span className="lala-showroom-label">Почта:</span>
            <a href="mailto:info@lalastore.ru" className="lala-showroom-value">
              info@lalastore.ru
            </a>
          </div>

          <div className="lala-showroom-note">
            Пожалуйста, свяжитесь с нами перед посещением, чтобы мы могли согласовать время вашего визита и наличие товаров.
          </div>

          <div className="lala-showroom-actions">
            <button
              type="button"
              className="lala-btn-yellow"
              onClick={() => openAskQuestion('contacts')}
            >
              НАПИСАТЬ НАМ
            </button>

            <div className="lala-social-circles" aria-label="Социальные сети">
              <a
                href="https://vk.com"
                target="_blank"
                rel="noreferrer"
                className="lala-social-circle-btn"
                title="VK"
              >
                VK
              </a>
              <a
                href="https://t.me"
                target="_blank"
                rel="noreferrer"
                className="lala-social-circle-btn"
                title="Telegram"
              >
                TG
              </a>
            </div>
          </div>
        </div>

        <div className="lala-showroom-map-box">
          <iframe
            title="Карта шоурума LalaSTORE — Москва, Электролитный проезд 3Б стр 6"
            className="lala-showroom-map-iframe"
            loading="lazy"
            src="https://www.openstreetmap.org/export/embed.html?bbox=37.595%2C55.664%2C37.630%2C55.680&layer=mapnik&marker=55.6725%2C37.6122"
          />
          <div className="lala-showroom-map-badge">
            LalaSTORE • м. Нагорная, Электролитный проезд 3Б стр 6
          </div>
        </div>
      </div>
    </section>
  );
}
