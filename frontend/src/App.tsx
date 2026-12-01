import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { DivisionsPage } from './pages/DivisionsPage';
import { ServicesPage } from './pages/ServicesPage';
import { NewsPage } from './pages/NewsPage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { DownloadsPage } from './pages/DownloadsPage';
import { RtiPage } from './pages/RtiPage';
import { PayOnlinePage } from './pages/PayOnlinePage';
import { AttractionsPage } from './pages/AttractionsPage';
import { ContactPage } from './pages/ContactPage';
import { AdminNewsPage } from './pages/AdminNewsPage';

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/divisions" element={<DivisionsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/news/:slug" element={<NewsDetailPage />} />
            <Route path="/downloads" element={<DownloadsPage />} />
            <Route path="/rti" element={<RtiPage />} />
            <Route path="/pay-online" element={<PayOnlinePage />} />
            <Route path="/attractions" element={<AttractionsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin" element={<AdminNewsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
};

export default App;
