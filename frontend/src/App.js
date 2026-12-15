import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import Portfolio from './components/Portfolio';
import RouteSeo from './components/RouteSeo';
const VeridiaCaseStudy = lazy(() => import('./components/VeridiaCaseStudy'));
import './App.css';

function RouteScroll() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <Router>
      <RouteSeo />
      <RouteScroll />
      <div className="App">
        <Routes>
          <Route path="/proyectos/veridia" element={<Suspense fallback={<main className="portfolio-shell" aria-label="Cargando caso de estudio" aria-busy="true" />}><VeridiaCaseStudy /></Suspense>} />
          <Route path="*" element={<Portfolio />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
