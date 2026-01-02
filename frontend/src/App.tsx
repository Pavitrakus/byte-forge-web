import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Manifesto from './pages/Manifesto';
import Infrastructure from './pages/Infrastructure';
import Team from './pages/Team';
import Events from './pages/Events';
import Certifications from './pages/Certifications';
import Prompthus from './pages/Prompthus';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  const [loaded, setLoaded] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background text-primary selection:bg-primary selection:text-background relative">
      <div className="noise-overlay" />
      <CustomCursor />
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      <Navbar visible={loaded} />
      <ScrollToTop />
      
      {loaded && (
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/manifesto" element={<Manifesto />} />
            <Route path="/infrastructure" element={<Infrastructure />} />
            <Route path="/team" element={<Team />} />
            <Route path="/events" element={<Events />} />
            <Route path="/certifications" element={<Certifications />} />
            <Route path="/prompthus" element={<Prompthus />} />
          </Routes>
        </AnimatePresence>
      )}
      
      {loaded && <Footer />}
    </div>
  );
}

export default App;
