import AboutTabs from '../components/AboutTabs.jsx';

export default function LicensesPage() {
  const certificates = [
    {
      title: 'Сертификат соответствия ЕАЭС',
      number: '№ ЕАЭС RU С-RU.АЯ46.В.18422/22',
      desc: 'Продукция для новорожденных и детей ясельного возраста (конверты, комбинезоны, комплекты на выписку из 100% органического хлопка).',
    },
    {
      title: 'Декларация о соответствии ТР ТС 007/2011',
      number: '№ ЕАЭС N RU Д-RU.РА01.В.44910/22',
      desc: 'О безопасности продукции, предназначенной для детей и подростков. Действительна на всей территории Таможенного союза.',
    },
  ];

  return (
    <>
      <AboutTabs pageTitle="О компании" breadcrumbCurrent="Лицензия" />

      <section className="page-section">
        <div className="container">
          <h2 className="section-title">Лицензия и сертификаты качества</h2>
          <p
            style={{
              fontSize: '13px',
              lineHeight: 1.65,
              color: '#555966',
              maxWidth: '780px',
              marginBottom: '28px',
            }}
          >
            Все товары интернет-магазина LalaSTORE проходят обязательную
            сертификацию и полностью соответствуют стандартам безопасности для
            малышей с первых дней жизни.
          </p>

          <div className="showcase-cards-grid">
            {certificates.map((cert) => (
              <div key={cert.number} className="showcase-card">
                <div>
                  <span className="showcase-tag">{cert.number}</span>
                  <h3 style={{ margin: '12px 0 8px', fontSize: '16px' }}>
                    {cert.title}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '13px',
                      lineHeight: 1.55,
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    {cert.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
