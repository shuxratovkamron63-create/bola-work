import AboutTabs from '../components/AboutTabs.jsx';
import ShowroomAddressBlock from '../components/ShowroomAddressBlock.jsx';

export default function ContactsPage() {
  return (
    <>
      <AboutTabs pageTitle="О компании" breadcrumbCurrent="Контакты" />
      <section className="page-section" style={{ paddingTop: '24px' }}>
        <ShowroomAddressBlock />
      </section>
    </>
  );
}
