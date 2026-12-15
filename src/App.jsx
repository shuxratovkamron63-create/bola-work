import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AskQuestionProvider } from './context/AskQuestionContext.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import MobileBottomNav from './components/MobileBottomNav.jsx';
import AskQuestionModal from './components/AskQuestionModal.jsx';
import HomePage from './pages/HomePage.jsx';
import NewsPage from './pages/NewsPage.jsx';
import NewsDetailPage from './pages/NewsDetailPage.jsx';
import ReviewsPage from './pages/ReviewsPage.jsx';
import ContactsPage from './pages/ContactsPage.jsx';
import LicensesPage from './pages/LicensesPage.jsx';
import AdminPage from './pages/AdminPage.jsx';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <BrowserRouter>
      <AskQuestionProvider>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Header
            isMenuOpen={mobileMenuOpen}
            onMenuOpenChange={setMobileMenuOpen}
          />

          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/news/:id" element={<NewsDetailPage />} />
              <Route path="/reviews" element={<ReviewsPage />} />
              <Route path="/contacts" element={<ContactsPage />} />
              <Route path="/licenses" element={<LicensesPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<Navigate to="/news" replace />} />
            </Routes>
          </main>

          <Footer />
          <MobileBottomNav onOpenMenu={() => setMobileMenuOpen(true)} />
          <AskQuestionModal />
        </div>
      </AskQuestionProvider>
    </BrowserRouter>
  );
}
