import React from 'react';
import { TopBar } from './components/TopBar';
import { Hero } from './components/Hero';
import { PainPoints } from './components/PainPoints';
import { ProductReveal } from './components/ProductReveal';
import { HowItWorks } from './components/HowItWorks';
import { Comparison } from './components/Comparison';
import { SocialProof } from './components/SocialProof';
import { Founder } from './components/Founder';
import { PricingAndOffer } from './components/PricingAndOffer';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-orion-black text-orion-text font-sans antialiased overflow-x-hidden selection:bg-orion-accent selection:text-white">
      <TopBar />
      <Hero />
      <PainPoints />
      <ProductReveal />
      <HowItWorks />
      <Comparison />
      <SocialProof />
      <Founder />
      <PricingAndOffer />
      <Footer />
    </div>
  );
};

export default App;