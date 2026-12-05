import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { PopupBannerSystem, TopAnnouncementRibbon } from '../banners/SiteBanners';

export const Layout: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F9FAFB] text-[#111518]">
      <TopAnnouncementRibbon />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <PopupBannerSystem />
    </div>
  );
};
