
import React from 'react';
import { 
  ChevronRight, 
  CheckCircle2, 
  XCircle, 
  ShieldCheck, 
  Star, 
  Clock, 
  Peace, 
  Compass, 
  Heart, 
  Check 
} from 'lucide-react';
import { Hero } from './components/Hero';
import { PainPoints } from './components/PainPoints';
import { Solution } from './components/Solution';
import { HowItWorks } from './components/HowItWorks';
import { Benefits } from './components/Benefits';
import { Comparison } from './components/Comparison';
import { Testimonials } from './components/Testimonials';
import { Audience } from './components/Audience';
import { Offer } from './components/Offer';
import { Guarantee } from './components/Guarantee';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Hero />
      <PainPoints />
      <Solution />
      <HowItWorks />
      <Benefits />
      <Comparison />
      <Testimonials />
      <Audience />
      <Offer />
      <Guarantee />
      <Footer />
    </div>
  );
};

export default App;
