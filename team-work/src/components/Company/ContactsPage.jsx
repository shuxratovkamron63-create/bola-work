import AboutTabs from './AboutTabs.jsx';
import ShowroomAddressBlock from './ShowroomAddressBlock.jsx';

export default function ContactsPage({ onNavigate }) {
  return (
    <>
      <AboutTabs
        activeTab="contacts"
        onNavigate={onNavigate}
        pageTitle="О компании"
        breadcrumbCurrent="Контакты"
      />
      <section className="lala-company-section" style={{ paddingTop: '20px' }}>
        <ShowroomAddressBlock />
      </section>
    </>
  );
}
