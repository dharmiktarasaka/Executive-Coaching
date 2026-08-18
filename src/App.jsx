import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import AssessmentQuiz from './components/AssessmentQuiz';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  const openBookingModal = () => setBookingModalOpen(true);
  const closeBookingModal = () => setBookingModalOpen(false);

  return (
    <div class="min-h-screen flex flex-col bg-background text-on-background selection:bg-secondary/30 selection:text-secondary">
      {/* Sticky Glass Navbar */}
      <Navbar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        openBookingModal={openBookingModal} 
      />

      {/* Main Page Routing */}
      <main class="flex-grow">
        {activePage === 'home' && (
          <HomePage setActivePage={setActivePage} openBookingModal={openBookingModal} />
        )}
        {activePage === 'services' && (
          <ServicesPage openBookingModal={openBookingModal} />
        )}
        {activePage === 'about' && (
          <AboutPage openBookingModal={openBookingModal} />
        )}
        {activePage === 'assessment' && (
          <div class="pt-24">
            <AssessmentQuiz openBookingModal={openBookingModal} />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer setActivePage={setActivePage} openBookingModal={openBookingModal} />

      {/* Booking Modal */}
      <BookingModal isOpen={bookingModalOpen} onClose={closeBookingModal} />
    </div>
  );
}
