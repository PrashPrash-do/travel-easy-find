
import React from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TransportOptions from '@/components/TransportOptions';
import TouristSpots from '@/components/TouristSpots';
import ShortDistanceBooking from '@/components/ShortDistanceBooking';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <TransportOptions />
        <TouristSpots />
        <ShortDistanceBooking />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
