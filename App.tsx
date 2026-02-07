import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Programs from './components/Programs';
import AiCoach from './components/AiCoach';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-black text-white font-sans selection:bg-brand selection:text-brand-black">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Programs />
        <AiCoach />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
};

export default App;