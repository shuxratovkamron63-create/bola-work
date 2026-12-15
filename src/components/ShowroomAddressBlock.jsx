import { useAskQuestion } from '../context/AskQuestionContext.jsx';

export default function ShowroomAddressBlock() {
  const { openAskQuestion } = useAskQuestion();

  return (
    <section className="showroom-wrapper" aria-label="Адрес шоурума">
      <div className="container">
        <div className="showroom-desktop-layout">
          <div className="showroom-info-card">
            <div className="showroom-info-row">
              <span className="showroom-label">Адрес шоурума:</span>
              <span className="showroom-value showroom-value-strong">
                Адрес шоурума: г. Москва, Электролитный проезд 3Б стр 6
              </span>
            </div>

            <div className="showroom-info-row">
              <span className="showroom-label">Метро:</span>
              <span className="showroom-value">Нагорная</span>
            </div>

            <div className="showroom-info-row">
              <span className="showroom-label">Режим работы:</span>
              <span className="showroom-value">Вторник-суббота : 10:00-19:00</span>
            </div>

            <div className="showroom-info-row">
              <span className="showroom-label">Выходные:</span>
              <span className="showroom-value">Воскресенье, понедельник : выходной</span>
            </div>

            <div className="showroom-info-row">
              <span className="showroom-label">Телефон:</span>
              <a href="tel:+79163613000" className="showroom-value showroom-value-strong">
                +7 916 361-30-00
              </a>
            </div>

            <div className="showroom-info-row">
              <span className="showroom-label">Почта:</span>
              <a href="mailto:info@lalastore.ru" className="showroom-value">
                info@lalastore.ru
              </a>
            </div>

            <div className="showroom-note">
              Пожалуйста, свяжитесь с нами перед посещением, чтобы мы могли
              согласовать время вашего визита и наличие товаров.
            </div>

            <div className="showroom-actions">
              <button
                type="button"
                className="btn-yellow"
                onClick={() => openAskQuestion('contacts')}
              >
                НАПИСАТЬ НАМ
              </button>

              <div className="social-circles" aria-label="Социальные сети">
                <a
                  href="https://vk.com"
                  target="_blank"
                  rel="noreferrer"
                  className="social-circle-btn"
                  title="VK"
                >
                  VK
                </a>
                <a
                  href="https://t.me"
                  target="_blank"
                  rel="noreferrer"
                  className="social-circle-btn"
                  title="Telegram"
                >
                  TG
                </a>
              </div>
            </div>
          </div>

          <div className="showroom-map-box">
            <iframe
              title="Карта шоурума LalaSTORE — Москва, Электролитный проезд 3Б стр 6"
              className="showroom-map-iframe"
              loading="lazy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=37.595%2C55.664%2C37.630%2C55.680&layer=mapnik&marker=55.6725%2C37.6122"
            />
            <div className="showroom-map-badge">
              LalaSTORE • м. Нагорная, Электролитный проезд 3Б стр 6
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
