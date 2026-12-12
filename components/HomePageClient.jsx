'use client';

import React, { useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { CurrencyProvider } from '@/components/CurrencyContext';
import TopBar from '@/components/TopBar';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import KeyFeaturesBar from '@/components/KeyFeaturesBar';
import AboutSection from '@/components/AboutSection';
import AccommodationSection from '@/components/AccommodationSection';
import AmenitiesSection from '@/components/AmenitiesSection';
import GallerySection from '@/components/GallerySection';
import AttractionsSection from '@/components/AttractionsSection';
import GoogleMapSection from '@/components/GoogleMapSection';
import FaqSection from '@/components/FaqSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import CardScrollReveal from '@/components/CardScrollReveal';
import LogoSplash from '@/components/LogoSplash';

// Lazy-load interactive modals & deferred banner so they don't bloat the initial page JS chunk
const BookingModal = dynamic(() => import('@/components/BookingModal'), { ssr: false });
const RoomDetailModal = dynamic(() => import('@/components/RoomDetailModal'), { ssr: false });
const CookieBanner = dynamic(() => import('@/components/CookieBanner'), { ssr: false });

export default function HomePageClient() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSessionId, setBookingSessionId] = useState(0);
  const [bookingData, setBookingData] = useState({});
  const [activeRoomDetail, setActiveRoomDetail] = useState(null);
  const [cookieModalForceOpen, setCookieModalForceOpen] = useState(false);

  const handleOpenBooking = useCallback((initialParams = {}) => {
    setBookingData(initialParams);
    setBookingSessionId((prev) => prev + 1);
    setBookingOpen(true);
  }, []);

  const handleCloseBooking = useCallback(() => {
    setBookingOpen(false);
  }, []);

  const handleOpenRoomDetails = useCallback((room) => {
    setActiveRoomDetail(room);
  }, []);

  const handleCloseRoomDetails = useCallback(() => {
    setActiveRoomDetail(null);
  }, []);

  const handleOpenCookies = useCallback(() => {
    setCookieModalForceOpen(true);
  }, []);

  const handleCloseCookies = useCallback(() => {
    setCookieModalForceOpen(false);
  }, []);

  return (
    <CurrencyProvider>
      <LogoSplash />
      <div className="site-wrapper">
        <TopBar />
        <Navbar onOpenBooking={() => handleOpenBooking()} />

        <main id="main-content">
          <Hero onOpenBooking={handleOpenBooking} />
          <KeyFeaturesBar />
          <AboutSection onSelectImage={() => handleOpenBooking()} />
          <AccommodationSection
            onOpenBooking={handleOpenBooking}
            onSelectRoomDetails={handleOpenRoomDetails}
          />
          <AmenitiesSection />
          <GallerySection />
          <AttractionsSection />
          <GoogleMapSection />
          <FaqSection />
          <ContactSection />
        </main>

        <Footer onOpenCookies={handleOpenCookies} />

        {/* Only mount heavy modals when opened */}
        {bookingOpen && (
          <BookingModal
            key={bookingSessionId}
            isOpen={bookingOpen}
            onClose={handleCloseBooking}
            initialData={bookingData}
          />
        )}

        {activeRoomDetail && (
          <RoomDetailModal
            key={activeRoomDetail.id}
            room={activeRoomDetail}
            onClose={handleCloseRoomDetails}
            onBookRoom={handleOpenBooking}
          />
        )}

        <CookieBanner
          forceOpen={cookieModalForceOpen}
          onCloseForce={handleCloseCookies}
        />

        <CardScrollReveal />
      </div>
    </CurrencyProvider>
  );
}
