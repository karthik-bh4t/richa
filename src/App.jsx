import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Component Imports
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ExploreHub from './components/ExploreHub'; // Section 2 Navigation Cards
import FeaturedWorkshopSection from './components/FeaturedWorkshopSection'; // Section 3 Standout Conversion Card
import Portfolio from './components/Portfolio'; // Reused as My Work page
import Workshops from './components/Workshops';
import Tutorials from './components/Tutorials';
import Classes from './components/Classes'; // Classes page
import PreviousWorkshops from './components/PreviousWorkshops'; // Previous Workshops archive page
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';
import { CosmicSpectrum } from './components/ui/cosmos-spectrum';
import BrushStrokeDivider from './components/Divider';

// Static Configuration
import { config as settingsData } from './data/config.js';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState('home');
  const [nextView, setNextView] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Transition handler
  const handleNavigate = (view) => {
    if (view === currentView || isTransitioning) return;
    setNextView(view);
    setIsTransitioning(true);
  };

  const renderActiveView = () => {
    switch (currentView) {
      case 'home':
        return (
          <>
            <Hero onNavigate={handleNavigate} />
            <BrushStrokeDivider color="var(--color-terracotta)" style={{ marginTop: '20px', marginBottom: '40px' }} />
            {/* Navigation hub cards */}
            <ExploreHub onNavigate={handleNavigate} />
            <BrushStrokeDivider color="var(--color-ochre)" style={{ marginTop: '40px', marginBottom: '40px' }} />
            {/* Standout upcoming workshop booking card */}
            <FeaturedWorkshopSection settings={settingsData} onNavigate={handleNavigate} />
            <BrushStrokeDivider color="var(--color-teal)" style={{ marginTop: '40px', marginBottom: '40px' }} />
            {/* Contact Details */}
            <Contact settings={settingsData} />
          </>
        );
      case 'my-work':
        return <Portfolio settings={settingsData} />;
      case 'classes':
      case 'shop':
        return <Classes settings={settingsData} onNavigate={handleNavigate} />;
      case 'workshops':
        return <Workshops settings={settingsData} onNavigate={handleNavigate} />;
      case 'previous-workshops':
        return <PreviousWorkshops settings={settingsData} onNavigate={handleNavigate} />;
      case 'tutorials':
        return <Tutorials settings={settingsData} onNavigate={handleNavigate} />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact settings={settingsData} />;
      default:
        return (
          <>
            <Hero onNavigate={handleNavigate} />
            <BrushStrokeDivider color="var(--color-terracotta)" style={{ marginTop: '20px', marginBottom: '40px' }} />
            <ExploreHub onNavigate={handleNavigate} />
            <BrushStrokeDivider color="var(--color-ochre)" style={{ marginTop: '40px', marginBottom: '40px' }} />
            <FeaturedWorkshopSection settings={settingsData} onNavigate={handleNavigate} />
            <BrushStrokeDivider color="var(--color-teal)" style={{ marginTop: '40px', marginBottom: '40px' }} />
            <Contact settings={settingsData} />
          </>
        );
    }
  };

  return (
    <>
      {/* Premium Cursor Trails */}
      <CustomCursor />

      {/* Screen Loader */}
      <AnimatePresence mode="wait">
        {loading && (
          <LoadingScreen key="loader" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Container */}
      {!loading && (
        <div className="app-container">
          {/* Header & Mobile Bottom Nav bar */}
          <Navbar
            settings={settingsData}
            currentView={currentView}
            onNavigate={handleNavigate}
          />

          {/* Staggered Slide Page Transition Interceptor */}
          <PageTransition
            trigger={isTransitioning}
            nextView={nextView}
            onCoverComplete={() => {
              setCurrentView(nextView);
            }}
            onRevealComplete={() => {
              setIsTransitioning(false);
              setNextView(null);
            }}
          />

          {/* Active Editorial Page Content */}
          <main style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentView}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                style={{ width: '100%', flexGrow: 1 }}
              >
                {renderActiveView()}
                <CosmicSpectrum color="original" blur />
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Global Footer consistently present at bottom of scrolls */}
          <Footer settings={settingsData} />
        </div>
      )}
    </>
  );
}
