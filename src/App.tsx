import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhyChooseUs } from './components/WhyChooseUs';
import { AboutUs } from './components/AboutUs';
import { Programmes } from './components/Programmes';
import { Stats } from './components/Stats';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { ContactUs } from './components/ContactUs';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden">
      {/* Structural layout items */}
      <Navbar />
      
      <main>
        {/* Sections following user conversion flow */}
        <Hero />
        <WhyChooseUs />
        <AboutUs />
        <Programmes />
        <Stats />
        <Testimonials />
        <FAQ />
        <ContactUs />
      </main>

      <Footer />
    </div>
  );
};

export default App;
