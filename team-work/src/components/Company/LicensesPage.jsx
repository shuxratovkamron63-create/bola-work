import AboutTabs from './AboutTabs.jsx';

export default function LicensesPage({ onNavigate }) {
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
      <AboutTabs
        activeTab="licenses"
        onNavigate={onNavigate}
        pageTitle="О компании"
        breadcrumbCurrent="Лицензия"
      />

      <section className="lala-company-section">
        <h2 className="lala-company-title">Лицензия и сертификаты качества</h2>
        <p className="lala-muted" style={{ maxWidth: '780px', marginBottom: '24px' }}>
          Все товары интернет-магазина LalaSTORE проходят обязательную сертификацию и
          полностью соответствуют стандартам безопасности для малышей с первых дней жизни.
        </p>

        <div className="lala-showcase-grid">
          {certificates.map((cert) => (
            <div key={cert.number} className="lala-showcase-card">
              <div>
                <span className="lala-showcase-tag">{cert.number}</span>
                <h3 style={{ margin: '12px 0 8px', fontSize: '16px' }}>{cert.title}</h3>
                <p className="lala-muted" style={{ margin: 0 }}>
                  {cert.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
