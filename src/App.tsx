import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhaleSection from './components/WhaleSection';
import Footer from './components/Footer';
import CosmosBackground from './components/CosmosBackground';
import GalaxyScene from './components/GalaxyScene';
import Resume from './components/Resume';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      {/* Layer 0: starfield canvas */}
      <CosmosBackground />

      {/* Layer 1: morphing 3-D galaxy (rocket → satellite → whale) */}
      <GalaxyScene />

      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <div style={{ position: 'relative', zIndex: 2 }}>
          <Navbar onResumeOpen={() => setResumeOpen(true)} />
          <main>
            <Hero />
            <Services />
            <WhaleSection />
          </main>
          <Footer />
        </div>
      )}

      {/* Floating resume panel — rendered above everything */}
      <Resume isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
